import { createMemoryStore } from "./memory-store";
import { createMongoStore, type MongoHandle } from "./mongo-store";
import type { Deps } from "./services";

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var ${name}`);
  return value;
}

const globalForMongo = globalThis as unknown as {
  __splMongo?: Promise<MongoHandle>;
  __splMemory?: ReturnType<typeof createMemoryStore>;
};

/** One Mongo connection per server instance (survives dev hot reloads). */
export function getDeps(): Promise<Deps> {
  // STORE=memory runs the app without a database (local smoke tests only).
  if (process.env.STORE === "memory") {
    if (process.env.NODE_ENV === "production" && !process.env.ALLOW_MEMORY_STORE) {
      throw new Error("STORE=memory is for local testing only");
    }
    globalForMongo.__splMemory ??= createMemoryStore();
    return Promise.resolve({
      store: globalForMongo.__splMemory,
      rootDomain: process.env.ROOT_DOMAIN ?? "spletne.com",
      codePepper: requireEnv("CODE_PEPPER"),
    });
  }
  globalForMongo.__splMongo ??= createMongoStore(
    requireEnv("MONGO_URI"),
    process.env.MONGO_DB ?? "spletne_platform",
  );
  return globalForMongo.__splMongo.then((h) => ({
    store: h.store,
    rootDomain: process.env.ROOT_DOMAIN ?? "spletne.com",
    codePepper: requireEnv("CODE_PEPPER"),
  }));
}
