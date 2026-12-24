import mongoose from 'mongoose';

/** One connection for the process. Indexes are built by `buildIndexes`, so a failure stops the start and is seen. */
export const connectMongo = async (url: string): Promise<void> => {
  mongoose.set('strictQuery', true);
  await mongoose.connect(url, { autoIndex: false, serverSelectionTimeoutMS: 10_000 });
};

/**
 * Builds the indexes every registered collection declares; one that exists is left alone. Unique indexes are what keep
 * two articles off one address and two people off one email, so the API does not start without them.
 */
export const buildIndexes = async (): Promise<number> => {
  const models = mongoose.modelNames().map((name) => mongoose.model(name));
  for (const model of models) await model.createIndexes();
  return models.length;
};

export const disconnectMongo = (): Promise<void> => mongoose.disconnect();
