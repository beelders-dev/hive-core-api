import express, {Application } from "express";
import {userRouter} from "../features/userRoutes";
import { authRouter } from "../features/userAuth";


const apiRoute = express.Router();
const setupRoutes = (app: Application) => {

    apiRoute.use('/', authRouter);
    apiRoute.use('/user', userRouter);

    app.use('/api',apiRoute)
}

export default setupRoutes;