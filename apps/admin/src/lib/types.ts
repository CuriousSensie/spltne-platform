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
}
