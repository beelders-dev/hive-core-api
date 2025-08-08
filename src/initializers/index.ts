import { setupMongo } from "../config/mongoDB";
import setupRoutes from "../config/setupRoutes";
import { Application } from "express";
import { AppConfig } from "../config/config";

const initializeApp = (app: Application, config: AppConfig) => {
  setupRoutes(app);

  setupMongo(config);
};

export default initializeApp;
