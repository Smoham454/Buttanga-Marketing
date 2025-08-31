// Optional MongoDB helper. All functions are no-ops when no URI is provided.

import { MongoClient } from 'mongodb';
import winston from 'winston';

const logger = winston.createLogger({
  transports: [new winston.transports.Console()],
});

let client; // MongoDB client

export async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    logger.warn('MONGODB_URI not set – database features disabled');
    return;
  }
  try {
    client = new MongoClient(uri);
    await client.connect();
    logger.info('Connected to MongoDB');
  } catch (err) {
    logger.error(`MongoDB connection failed: ${err.message}`);
  }
}

export async function saveLog(entry) {
  if (!client) return;
  try {
    const db = client.db();
    await db.collection('logs').insertOne({ ...entry, createdAt: new Date() });
  } catch (err) {
    logger.error('Failed to save log', err);
  }
}

export async function close() {
  try {
    await client?.close();
  } catch (e) {
    // ignore
  }
}

