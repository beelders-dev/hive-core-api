import dotenv from "dotenv";
dotenv.config();

export type AppConfig = {
  port: number;
  db: {
    mongodb_uri: string;
  };
};

export const config = {
  port: process.env.PORT,

  db: {
    mongodb_uri: process.env.MONGODB_URI,
  },
};
