import mongoose from 'mongoose';
import config from './config';
import app from './app';
import pino from 'pino';


const logger = pino();


const start = async () => {
await mongoose.connect(config.mongoUri);
logger.info('Mongo connected');
app.listen(config.port, () => logger.info(`Listening on ${config.port}`));
};


start().catch(err => {
logger.error(err);
process.exit(1);
});