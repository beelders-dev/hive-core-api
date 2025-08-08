import { Error } from "mongoose";
import { AppConfig } from "./config";
import mongoose from "mongoose";

export const setupMongo = async (config: AppConfig) => {
  const connectionURI = config.db.mongodb_uri;
  try {
    await mongoose.connect(connectionURI);
  } catch (err) {
    throw new Error(`Error connecting to database.\n ${err}`);
  }
};
