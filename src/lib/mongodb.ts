import { MongoClient, type Db } from "mongodb";

declare global {
  var _solimanMongoPromise: Promise<MongoClient> | undefined;
}

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  return Boolean(
    uri &&
      uri.trim() &&
      !uri.includes("<username>") &&
      !uri.includes("<password>")
  );
}

export async function getMongoDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || !isMongoConfigured()) {
    throw new Error("MONGODB_URI is not configured.");
  }

  let clientPromise: Promise<MongoClient>;

  if (process.env.NODE_ENV === "development") {
    if (!global._solimanMongoPromise) {
      const client = new MongoClient(uri);
      global._solimanMongoPromise = client.connect();
    }
    clientPromise = global._solimanMongoPromise;
  } else {
    if (!global._solimanMongoPromise) {
      const client = new MongoClient(uri);
      global._solimanMongoPromise = client.connect();
    }
    clientPromise = global._solimanMongoPromise;
  }

  const client = await clientPromise;
  const dbName = process.env.MONGODB_DB?.trim() || undefined;
  return dbName ? client.db(dbName) : client.db();
}
