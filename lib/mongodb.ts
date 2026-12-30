import mongoose from 'mongoose';

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // The connection is cached on the global object so that Next.js dev
  // hot-reloads (which re-evaluate modules) reuse one connection instead of
  // opening a new one per reload.
  var mongoose: MongooseCache | undefined;
}

async function connectDB() {
  // Read the env var at call time, not at module load: throwing here would
  // make every import of this module fail, which would break the contact
  // API's documented "no MongoDB configured" fallback paths.
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }

  let cached = global.mongoose;
  if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, { bufferCommands: false });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectDB;