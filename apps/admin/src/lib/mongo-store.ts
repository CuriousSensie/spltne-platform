import { MongoClient, MongoServerError, type Collection, type Db } from "mongodb";
import { DuplicateError, type AdminRecord, type ContentRecord, type OrderRecord, type SiteRecord, type SiteRequest, type LoginEvent, type Store, type TicketRecord, type VisitRecord, type VisitSummary } from "./types";

type Doc<T extends { id: string }> = Omit<T, "id"> & { _id: string };
type ContentDoc = Omit<ContentRecord, "slug"> & { _id: string };
type AttemptDoc = { key: string; at: Date };

const toDoc = <T extends { id: string }>({ id, ...rest }: T): Doc<T> => ({ _id: id, ...rest }) as unknown as Doc<T>;
const fromDoc = <T extends { id: string }>({ _id, ...rest }: Doc<T>): T => ({ id: _id, ...rest }) as unknown as T;

function mapDuplicate(error: unknown): never {
  if (error instanceof MongoServerError && error.code === 11000) {
    const field = Object.keys(error.keyPattern ?? {})[0] ?? "key";
    throw new DuplicateError(field);
  }
  throw error;
}

const VISIT_TTL_SECONDS = 180 * 24 * 60 * 60;

export interface MongoHandle {
  store: Store;
  db: Db;
  close(): Promise<void>;
}

export async function createMongoStore(uri: string, dbName: string): Promise<MongoHandle> {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10_000 });
  await client.connect();
  const db = client.db(dbName);
  const sites: Collection<Doc<SiteRecord>> = db.collection("sites");
  const content: Collection<ContentDoc> = db.collection("content");
  const attempts: Collection<AttemptDoc> = db.collection("attempts");
  const admins: Collection<Doc<AdminRecord>> = db.collection("admins");
  const requests: Collection<Doc<SiteRequest>> = db.collection("requests");
  const orders: Collection<Doc<OrderRecord>> = db.collection("orders");
  const tickets: Collection<{ _id: string; slug: string; expiresAt: Date }> = db.collection("tickets");
  const visits: Collection<Doc<VisitRecord>> = db.collection("visits");
  const logins: Collection<Doc<LoginEvent>> = db.collection("login_events");

  await Promise.all([
    sites.createIndex({ slug: 1 }, { unique: true }),
    sites.createIndex({ host: 1 }, { unique: true }),
    sites.createIndex({ codeHash: 1 }, { unique: true }),
    sites.createIndex({ apiTokenHash: 1 }, { unique: true }),
    sites.createIndex({ status: 1, expiresAt: 1 }),
    attempts.createIndex({ key: 1, at: -1 }),
    // Failure records are only useful for the lockout window; Mongo reaps them.
    attempts.createIndex({ at: 1 }, { expireAfterSeconds: 24 * 60 * 60 }),
    admins.createIndex({ email: 1 }, { unique: true }),
    requests.createIndex({ slug: 1, createdAt: -1 }),
    requests.createIndex({ status: 1, createdAt: -1 }),
    orders.createIndex({ slug: 1, acceptedAt: -1 }),
    // Login tickets live for a minute; Mongo reaps them after that.
    tickets.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    // Visit history is only useful while the pitch is alive; Mongo reaps it after 180 days.
    visits.createIndex({ slug: 1, startedAt: -1 }),
    visits.createIndex({ slug: 1, sid: 1, startedAt: -1 }),
    visits.createIndex({ startedAt: 1 }, { expireAfterSeconds: VISIT_TTL_SECONDS }),
    logins.createIndex({ slug: 1, at: -1 }),
    logins.createIndex({ at: 1 }, { expireAfterSeconds: VISIT_TTL_SECONDS }),
  ]);

  const one = async (filter: Partial<Doc<SiteRecord>>) => {
    const d = await sites.findOne(filter as never);
    return d ? fromDoc<SiteRecord>(d) : null;
  };

  const store: Store = {
    getSiteBySlug: (slug) => one({ slug }),
    getSiteByTokenHash: (apiTokenHash) => one({ apiTokenHash }),
    getSiteByCodeHash: (codeHash) => one({ codeHash }),
    async insertSite(site) {
      try { await sites.insertOne(toDoc(site) as never); } catch (e) { mapDuplicate(e); }
    },
    async updateSite(slug, patch) {
      try {
        const r = await sites.updateOne({ slug }, { $set: patch as never });
        return r.matchedCount === 1;
      } catch (e) { return mapDuplicate(e); }
    },
    async listSites() {
      const docs = await sites.find().sort({ createdAt: -1 }).toArray();
      return docs.map((d) => fromDoc<SiteRecord>(d));
    },
    async recordFailure(key, at) { await attempts.insertOne({ key, at }); },
    async countFailures(key, since) {
      const [count, last] = await Promise.all([
        attempts.countDocuments({ key, at: { $gte: since } }),
        attempts.find({ key, at: { $gte: since } }).sort({ at: -1 }).limit(1).next(),
      ]);
      return { count, last: last?.at ?? null };
    },
    async clearFailures(key) { await attempts.deleteMany({ key }); },
    async getContent(slug) {
      const d = await content.findOne({ _id: slug });
      return d ? ({ ...d, slug: d._id } as ContentRecord) : null;
    },
    async upsertContent(slug, patch) {
      await content.updateOne(
        { _id: slug },
        {
          $set: patch as never,
          $setOnInsert: {
            ...(patch.schemaJson ? {} : { schemaJson: {} }),
            ...(patch.defaults !== undefined ? {} : { defaults: null }),
            ...(patch.draft !== undefined ? {} : { draft: null }),
            ...(patch.published !== undefined ? {} : { published: null }),
            ...(patch.publishedAt !== undefined ? {} : { publishedAt: null }),
            ...(patch.updatedAt ? {} : { updatedAt: new Date() }),
            ...(patch.updatedBy ? {} : { updatedBy: "system" }),
          } as never,
        },
        { upsert: true },
      );
    },
    async deleteContent(slug) { await content.deleteOne({ _id: slug }); },
    async getAdminByEmail(email) {
      const d = await admins.findOne({ email });
      return d ? fromDoc<AdminRecord>(d) : null;
    },
    async insertAdmin(admin) {
      try { await admins.insertOne(toDoc(admin) as never); } catch (e) { mapDuplicate(e); }
    },
    async insertRequest(request) { await requests.insertOne(toDoc(request) as never); },
    async getRequest(id) {
      const d = await requests.findOne({ _id: id });
      return d ? fromDoc<SiteRequest>(d) : null;
    },
    async listRequests(filter = {}) {
      const query: Record<string, unknown> = {};
      if (filter.slug) query.slug = filter.slug;
      if (filter.status) query.status = filter.status;
      const docs = await requests.find(query as never).sort({ createdAt: -1 }).toArray();
      return docs.map((d) => fromDoc<SiteRequest>(d));
    },
    async updateRequest(id, patch) {
      const r = await requests.updateOne({ _id: id }, { $set: patch as never });
      return r.matchedCount === 1;
    },
    async countRequestsSince(slug, since) { return requests.countDocuments({ slug, createdAt: { $gte: since } }); },
    async deleteRequestsFor(slug) { await requests.deleteMany({ slug }); },
    async insertOrder(order) { await orders.insertOne(toDoc(order) as never); },
    async listOrders(slug) {
      const docs = await orders.find({ slug }).sort({ acceptedAt: -1 }).toArray();
      return docs.map((d) => fromDoc<OrderRecord>(d));
    },
    async deleteOrdersFor(slug) { await orders.deleteMany({ slug }); },
    async insertTicket(ticket) { await tickets.insertOne({ _id: ticket.hash, slug: ticket.slug, expiresAt: ticket.expiresAt }); },
    async consumeTicket(hash, slug, now) {
      // One atomic delete: of two concurrent redemptions only one can win.
      const r = await tickets.deleteOne({ _id: hash, slug, expiresAt: { $gt: now } });
      return r.deletedCount === 1;
    },
    async getLatestVisit(slug, sid) {
      const d = await visits.find({ slug, sid }).sort({ startedAt: -1 }).limit(1).next();
      return d ? fromDoc<VisitRecord>(d) : null;
    },
    async insertVisit(visit) { await visits.insertOne(toDoc(visit) as never); },
    async updateVisit(id, { set, inc, max }) {
      const update: Record<string, Record<string, unknown>> = {};
      if (set && Object.keys(set).length) update.$set = { ...set };
      const incs: Record<string, number> = {};
      if (inc?.pageviews) incs.pageviews = inc.pageviews;
      if (inc?.activeSec) incs.activeSec = inc.activeSec;
      if (inc?.phone) incs["taps.phone"] = inc.phone;
      if (inc?.email) incs["taps.email"] = inc.email;
      if (inc?.cta) incs["taps.cta"] = inc.cta;
      if (Object.keys(incs).length) update.$inc = incs;
      if (max?.maxScroll !== undefined) update.$max = { maxScroll: max.maxScroll };
      if (!Object.keys(update).length) return (await visits.countDocuments({ _id: id })) === 1;
      const r = await visits.updateOne({ _id: id }, update as never);
      return r.matchedCount === 1;
    },
    async listVisits(slug, limit) {
      const docs = await visits.find({ slug }).sort({ startedAt: -1 }).limit(limit).toArray();
      return docs.map((d) => fromDoc<VisitRecord>(d));
    },
    async visitSummaries() {
      const rows = await visits
        .aggregate<{ _id: string; visits: number; unseen: number; lastAt: Date }>([
          { $match: { internal: false } },
          {
            $group: {
              _id: "$slug",
              visits: { $sum: 1 },
              unseen: { $sum: { $cond: ["$seen", 0, 1] } },
              lastAt: { $max: "$lastSeenAt" },
            },
          },
        ])
        .toArray();
      return rows.map((r): VisitSummary => ({ slug: r._id, visits: r.visits, unseen: r.unseen, lastAt: r.lastAt }));
    },
    async markVisitsSeen(slug) { await visits.updateMany({ slug, seen: false }, { $set: { seen: true } }); },
    async insertLoginEvent(event) { await logins.insertOne(toDoc(event) as never); },
    async listLoginEvents(slug, limit) {
      const docs = await logins.find({ slug }).sort({ at: -1 }).limit(limit).toArray();
      return docs.map((d) => fromDoc<LoginEvent>(d));
    },
    async deleteVisitsFor(slug) {
      await Promise.all([visits.deleteMany({ slug }), logins.deleteMany({ slug })]);
    },
  };

  return { store, db, close: () => client.close() };
}
