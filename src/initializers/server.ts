import express, { Request, Response } from "express";
import { config } from "../config/config";
import initializeApp from ".";
import cors from "cors";

export const setupServer = () => {
  const app = express();
  const port = config.port;
  app.use(express.json());

  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true, // if using cookies or auth headers
    })
  );

  initializeApp(app, config);

  app.listen(port, () => {
    console.log(`Listening to port ${port}`);
  });
};
