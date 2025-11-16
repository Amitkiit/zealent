import { MyListItem } from '../models/mylist.model';
import Redis from 'ioredis';
import config from '../config';


const redis = new Redis(config.redisUrl);


function cacheKey(userId: string, page: number, limit: number) {
return `mylist:user:${userId}:page:${page}:limit:${limit}`;
}


export const addToMyList = async (userId: string, contentId: string, contentType: 'Movie' | 'TVShow') => {
// create (unique index will prevent duplicates)
try {
const item = await MyListItem.create({ userId, contentId, contentType });
// invalidate simple pattern - in prod use a key set or optimized invalidation
await redis.keys(`mylist:user:${userId}:*`).then(keys => keys.length ? redis.del(...keys) : 0);
return item;
} catch (err: any) {
if (err.code === 11000) throw new Error('DUPLICATE');
throw err;
}
};


export const removeFromMyList = async (userId: string, contentId: string) => {
const res = await MyListItem.findOneAndDelete({ userId, contentId }).lean();
await redis.keys(`mylist:user:${userId}:*`).then(keys => keys.length ? redis.del(...keys) : 0);
return res;
};


export const listMyItems = async (userId: string, page = 1, limit = 20) => {
const key = cacheKey(userId, page, limit);
const cached = await redis.get(key);
if (cached) return JSON.parse(cached);


const skip = (page - 1) * limit;
// populate minimal content preview from Movie/TVShow collections
const items = await MyListItem.find({ userId })
.sort({ createdAt: -1 })
.skip(skip)
.limit(limit)
.lean();


// Simple projection - in real app use aggregation and join to content collections
const total = await MyListItem.countDocuments({ userId });
const result = { items, page, limit, total };


await redis.set(key, JSON.stringify(result), 'EX', config.cacheTtl);
return result;
};