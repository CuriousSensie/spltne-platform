export type SiteStatus = "draft" | "live" | "expired" | "deleted";

export interface SiteRecord {
  id: string;
  slug: string;
  host: string;
  businessName: string;
  contactEmail: string;
  passwordHash: string;
  /** Encrypted copy of the current client password (admin display only, see sealSecret). Absent for passwords set before it existed. */
  passwordCipher?: string;
  /** When the current client password was set. */
  passwordSetAt?: Date;
  /** HMAC of the 6-char preview code typed on spletne.com. */
  codeHash: string;
  /** sha256 of the per-site bearer token the site uses to call this app. */
  apiTokenHash: string;
  status: SiteStatus;
  expiresAt: Date;
  createdAt: Date;
  vercelProjectId?: string;
}

export type RequestKind = "delete" | "reserve";
export type RequestStatus = "open" | "handled";

/** A message from a client's preview: "delete my site", or "reserve" = the order form (wishes, logo, photos). Shown in the admin and emailed to us. */
export interface SiteRequest {
  id: string;
  slug: string;
  kind: RequestKind;
  status: RequestStatus;
  /** Reserve: wishes and notes. Delete: empty (older delete requests may carry a reason). */
  message: string;
  name: string;
  phone: string;
  /** The email the client typed in the order form, else the one on the site record when the request was made. */
  contactEmail: string;
  /** Names of the files the client attached. The files themselves are never stored: they only go out in the email. */
  attachments?: string[];
  createdAt: Date;
  /** False when the notification email could not be sent; the request is still in the admin. */
  notified: boolean;
  handledAt?: Date;
  handledBy?: string;
}

/**
 * The client confirmed the order on spletne.com ("Potrditev naročila") before paying the first part. Kept as the record
 * of what they agreed to: the B2B and offer-terms box (required), and whether we may use the site as a reference.
 */
export interface OrderRecord {
  id: string;
  slug: string;
  companyName: string;
  email: string;
  /** Unticked = the second payment is FINAL_PAYMENT_EUR + REFERENCE_SURCHARGE_EUR. */
  referenceAllowed: boolean;
  finalPaymentEur: number;
  /** Which wording of the offer terms the client accepted (`ORDER_TERMS_VERSION`). */
  termsVersion: string;
  acceptedAt: Date;
  /** Client IP and browser as seen by spletne.com, as evidence of the acceptance. */
  ip: string;
  userAgent: string;
}

export interface ContentRecord {
  slug: string;
  schemaJson: Record<string, unknown>;
  defaults: unknown;
  draft: unknown;
  published: unknown;
  publishedAt: Date | null;
  updatedAt: Date;
  updatedBy: string;
}

export interface AdminRecord {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

/** A one-minute, single-use pass that logs a client into their preview after they typed the code on spletne.com. */
export interface TicketRecord {
  /** sha256 of the ticket; the ticket itself is never stored. */
  hash: string;
  slug: string;
  expiresAt: Date;
}

export class DuplicateError extends Error {
  constructor(public readonly field: string) {
    super(`Duplicate ${field}`);
    this.name = "DuplicateError";
  }
}

export interface Store {
  getSiteBySlug(slug: string): Promise<SiteRecord | null>;
  getSiteByTokenHash(hash: string): Promise<SiteRecord | null>;
  getSiteByCodeHash(hash: string): Promise<SiteRecord | null>;
  /** Throws DuplicateError on slug/host/code collision. */
  insertSite(site: SiteRecord): Promise<void>;
  /** Throws DuplicateError when `codeHash` or similar unique fields collide with another site. */
  updateSite(slug: string, patch: Partial<Omit<SiteRecord, "id" | "slug">>): Promise<boolean>;
  listSites(): Promise<SiteRecord[]>;

  recordFailure(key: string, at: Date): Promise<void>;
  countFailures(key: string, since: Date): Promise<{ count: number; last: Date | null }>;
  clearFailures(key: string): Promise<void>;

  getContent(slug: string): Promise<ContentRecord | null>;
  upsertContent(slug: string, patch: Partial<Omit<ContentRecord, "slug">>): Promise<void>;
  deleteContent(slug: string): Promise<void>;

  getAdminByEmail(email: string): Promise<AdminRecord | null>;
  insertAdmin(admin: AdminRecord): Promise<void>;

  insertRequest(request: SiteRequest): Promise<void>;
  getRequest(id: string): Promise<SiteRequest | null>;
  /** Newest first. */
  listRequests(filter?: { slug?: string; status?: RequestStatus }): Promise<SiteRequest[]>;
  /** Returns false when the id is unknown. */
  updateRequest(id: string, patch: Partial<Omit<SiteRequest, "id" | "slug">>): Promise<boolean>;
  countRequestsSince(slug: string, since: Date): Promise<number>;
  /** Removes every request of a site (used when the site is deleted for good). */
  deleteRequestsFor(slug: string): Promise<void>;

  insertOrder(order: OrderRecord): Promise<void>;
  /** Newest first. */
  listOrders(slug: string): Promise<OrderRecord[]>;
  deleteOrdersFor(slug: string): Promise<void>;

  insertTicket(ticket: TicketRecord): Promise<void>;
  /** Atomically uses up a ticket: true only if it exists for this site and has not expired. */
  consumeTicket(hash: string, slug: string, now: Date): Promise<boolean>;
}
