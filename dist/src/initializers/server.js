"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupServer = void 0;
const express_1 = __importDefault(require("express"));
const config_1 = require("../config/config");
const setupRoutes_1 = __importDefault(require("../config/setupRoutes"));
const setupServer = () => {
    console.log(`reached server.ts`);
    const app = (0, express_1.default)();
    const port = config_1.config.port;
    (0, setupRoutes_1.default)(app);
    app.listen(port, () => {
        console.log(`Listening to port ${port}`);
    });
};
exports.setupServer = setupServer;
