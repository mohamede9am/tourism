import mongoose from 'mongoose';

/** One connection for the process. `autoIndex` stays off in production: indexes are built by a migration step. */
export const connectMongo = async (url: string, production: boolean): Promise<void> => {
  mongoose.set('strictQuery', true);
  await mongoose.connect(url, { autoIndex: !production, serverSelectionTimeoutMS: 10_000 });
};

export const disconnectMongo = (): Promise<void> => mongoose.disconnect();
