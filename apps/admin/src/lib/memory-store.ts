import { DuplicateError, type AdminRecord, type ContentRecord, type OrderRecord, type SiteRecord, type SiteRequest, type LoginEvent, type Store, type TicketRecord, type VisitRecord, type VisitSummary } from "./types";

/** In-memory Store for tests and offline dev. Mirrors the Mongo unique indexes. */
export function createMemoryStore(): Store {
  const sites = new Map<string, SiteRecord>();
  const content = new Map<string, ContentRecord>();
  const admins = new Map<string, AdminRecord>();
  const failures = new Map<string, Date[]>();
  const requests = new Map<string, SiteRequest>();
  const tickets = new Map<string, TicketRecord>();
  const orders = new Map<string, OrderRecord>();
  const visits = new Map<string, VisitRecord>();
  const logins = new Map<string, LoginEvent>();
  const find = (pred: (s: SiteRecord) => boolean) => [...sites.values()].find(pred) ?? null;

  return {
    async getSiteBySlug(slug) { return sites.get(slug) ?? null; },
    async getSiteByTokenHash(h) { return find((s) => s.apiTokenHash === h); },
    async getSiteByCodeHash(h) { return find((s) => s.codeHash === h); },
    async insertSite(site) {
      if (sites.has(site.slug)) throw new DuplicateError("slug");
      if (find((s) => s.host === site.host)) throw new DuplicateError("host");
      if (find((s) => s.codeHash === site.codeHash)) throw new DuplicateError("code");
      sites.set(site.slug, { ...site });
    },
    async updateSite(slug, patch) {
      const s = sites.get(slug);
      if (!s) return false;
      if (patch.codeHash && find((o) => o.slug !== slug && o.codeHash === patch.codeHash)) throw new DuplicateError("code");
      sites.set(slug, { ...s, ...patch });
      return true;
    },
    async listSites() {
      return [...sites.values()].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    },
    async recordFailure(key, at) { failures.set(key, [...(failures.get(key) ?? []), at]); },
    async countFailures(key, since) {
      const hits = (failures.get(key) ?? []).filter((d) => d >= since);
      return { count: hits.length, last: hits.at(-1) ?? null };
    },
    async clearFailures(key) { failures.delete(key); },
    async getContent(slug) { return content.get(slug) ?? null; },
    async upsertContent(slug, patch) {
      const prev = content.get(slug) ?? {
        slug, schemaJson: {}, defaults: null, draft: null, published: null,
        publishedAt: null, updatedAt: new Date(), updatedBy: "system",
      };
      content.set(slug, { ...prev, ...patch, slug });
    },
    async deleteContent(slug) { content.delete(slug); },
    async getAdminByEmail(email) { return [...admins.values()].find((a) => a.email === email) ?? null; },
    async insertAdmin(admin) {
      if ([...admins.values()].some((a) => a.email === admin.email)) throw new DuplicateError("email");
      admins.set(admin.id, admin);
    },
    async insertRequest(request) { requests.set(request.id, { ...request }); },
    async getRequest(id) { return requests.get(id) ?? null; },
    async listRequests(filter = {}) {
      return [...requests.values()]
        .filter((r) => (!filter.slug || r.slug === filter.slug) && (!filter.status || r.status === filter.status))
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    },
    async updateRequest(id, patch) {
      const r = requests.get(id);
      if (!r) return false;
      requests.set(id, { ...r, ...patch });
      return true;
    },
    async countRequestsSince(slug, since) {
      return [...requests.values()].filter((r) => r.slug === slug && r.createdAt >= since).length;
    },
    async insertOrder(order) { orders.set(order.id, { ...order }); },
    async listOrders(slug) {
      return [...orders.values()].filter((o) => o.slug === slug).sort((a, b) => b.acceptedAt.getTime() - a.acceptedAt.getTime());
    },
    async deleteOrdersFor(slug) {
      for (const [id, o] of orders) if (o.slug === slug) orders.delete(id);
    },
    async deleteRequestsFor(slug) {
      for (const [id, r] of requests) if (r.slug === slug) requests.delete(id);
    },
    async insertTicket(ticket) { tickets.set(ticket.hash, { ...ticket }); },
    async consumeTicket(hash, slug, now) {
      const t = tickets.get(hash);
      if (!t || t.slug !== slug) return false;
      tickets.delete(hash);
      return t.expiresAt > now;
    },
    async getLatestVisit(slug, sid) {
      return [...visits.values()]
        .filter((v) => v.slug === slug && v.sid === sid)
        .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())[0] ?? null;
    },
    async insertVisit(visit) { visits.set(visit.id, { ...visit, taps: { ...visit.taps } }); },
    async updateVisit(id, { set, inc, max }) {
      const v = visits.get(id);
      if (!v) return false;
      const next: VisitRecord = { ...v, ...set, taps: { ...v.taps } };
      if (inc?.pageviews) next.pageviews += inc.pageviews;
      if (inc?.activeSec) next.activeSec += inc.activeSec;
      if (inc?.phone) next.taps.phone += inc.phone;
      if (inc?.email) next.taps.email += inc.email;
      if (inc?.cta) next.taps.cta += inc.cta;
      if (max?.maxScroll !== undefined) next.maxScroll = Math.max(next.maxScroll, max.maxScroll);
      visits.set(id, next);
      return true;
    },
    async listVisits(slug, limit) {
      return [...visits.values()]
        .filter((v) => v.slug === slug)
        .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
        .slice(0, limit);
    },
    async visitSummaries() {
      const bySlug = new Map<string, VisitSummary>();
      for (const v of visits.values()) {
        if (v.internal) continue;
        const s = bySlug.get(v.slug) ?? { slug: v.slug, visits: 0, unseen: 0, lastAt: null };
        s.visits += 1;
        if (!v.seen) s.unseen += 1;
        if (!s.lastAt || v.lastSeenAt > s.lastAt) s.lastAt = v.lastSeenAt;
        bySlug.set(v.slug, s);
      }
      return [...bySlug.values()];
    },
    async markVisitsSeen(slug) {
      for (const [id, v] of visits) if (v.slug === slug && !v.seen) visits.set(id, { ...v, seen: true });
    },
    async insertLoginEvent(event) { logins.set(event.id, { ...event }); },
    async listLoginEvents(slug, limit) {
      return [...logins.values()]
        .filter((e) => e.slug === slug)
        .sort((a, b) => b.at.getTime() - a.at.getTime())
        .slice(0, limit);
    },
    async deleteVisitsFor(slug) {
      for (const [id, v] of visits) if (v.slug === slug) visits.delete(id);
      for (const [id, e] of logins) if (e.slug === slug) logins.delete(id);
    },
  };
}
