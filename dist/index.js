"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = __importDefault(require("./config"));
const app_1 = __importDefault(require("./app"));
const pino_1 = __importDefault(require("pino"));
const logger = (0, pino_1.default)();
const start = async () => {
    await mongoose_1.default.connect(config_1.default.mongoUri);
    logger.info('Mongo connected');
    app_1.default.listen(config_1.default.port, () => logger.info(`Listening on ${config_1.default.port}`));
};
start().catch(err => {
    logger.error(err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map