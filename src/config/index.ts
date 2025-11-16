import dotenv from 'dotenv';
dotenv.config();


export default {
port: process.env.PORT || 4000,
mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/mylistdb',
redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
cacheTtl: Number(process.env.CACHE_TTL_SECONDS || 30)
};