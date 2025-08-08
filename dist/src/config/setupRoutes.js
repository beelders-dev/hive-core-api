"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userRoutes_1 = __importDefault(require("../features/userRoutes"));
const apiRoute = express_1.default.Router();
const setupRoutes = (app) => {
    console.log(userRoutes_1.default);
    app.get('/', (req, res) => {
        console.log(`Who's your daddy?`);
        res.sendStatus(200);
    });
};
exports.default = setupRoutes;
