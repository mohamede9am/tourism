import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import { afterAll, beforeAll, beforeEach } from 'vitest';
import { buildIndexes, connectMongo, disconnectMongo } from '../src/db/mongo';
import '../src/entrypoints/stores.mongo';
import { emptyMongo } from './deps';

/**
 * Runs before every test file. Without `TEST_MONGO_URL` it does nothing. With it, each file gets a database of its own
 * with the real indexes, emptied before each test and dropped at the end.
 */
const url = process.env.TEST_MONGO_URL;

if (url) {
  beforeAll(async () => {
    const own = new URL(url);
    own.pathname = `/siyaha_test_${randomUUID().slice(0, 8)}`;
    await connectMongo(own.href);
    await buildIndexes();
  }, 60_000);
  beforeEach(emptyMongo);
  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await disconnectMongo();
  });
}
