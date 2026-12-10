import "server-only";
import { MongoClient, type Db } from "mongodb";

// Re-use one connection across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _clearSpanMongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  const uri = process.env.DATABASE_URI;
  if (!uri) throw new Error("DATABASE_URI is not set");
  if (!globalForMongo._clearSpanMongo) {
    globalForMongo._clearSpanMongo = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 }).connect().catch(error => {
      globalForMongo._clearSpanMongo = undefined;
      throw error;
    });
  }
  // Always use our own database, whatever database name the URI ends with.
  return (await globalForMongo._clearSpanMongo).db(process.env.DATABASE_NAME || "clearspan");
}
