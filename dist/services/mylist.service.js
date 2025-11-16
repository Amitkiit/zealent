"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listMyItems = exports.removeFromMyList = exports.addToMyList = void 0;
const mylist_model_1 = require("../models/mylist.model");
const ioredis_1 = __importDefault(require("ioredis"));
const config_1 = __importDefault(require("../config"));
const redis = new ioredis_1.default(config_1.default.redisUrl);
function cacheKey(userId, page, limit) {
    return `mylist:user:${userId}:page:${page}:limit:${limit}`;
}
const addToMyList = async (userId, contentId, contentType) => {
    // create (unique index will prevent duplicates)
    try {
        const item = await mylist_model_1.MyListItem.create({ userId, contentId, contentType });
        // invalidate simple pattern - in prod use a key set or optimized invalidation
        await redis.keys(`mylist:user:${userId}:*`).then(keys => keys.length ? redis.del(...keys) : 0);
        return item;
    }
    catch (err) {
        if (err.code === 11000)
            throw new Error('DUPLICATE');
        throw err;
    }
};
exports.addToMyList = addToMyList;
const removeFromMyList = async (userId, contentId) => {
    const res = await mylist_model_1.MyListItem.findOneAndDelete({ userId, contentId }).lean();
    await redis.keys(`mylist:user:${userId}:*`).then(keys => keys.length ? redis.del(...keys) : 0);
    return res;
};
exports.removeFromMyList = removeFromMyList;
const listMyItems = async (userId, page = 1, limit = 20) => {
    const key = cacheKey(userId, page, limit);
    const cached = await redis.get(key);
    if (cached)
        return JSON.parse(cached);
    const skip = (page - 1) * limit;
    // populate minimal content preview from Movie/TVShow collections
    const items = await mylist_model_1.MyListItem.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();
    // Simple projection - in real app use aggregation and join to content collections
    const total = await mylist_model_1.MyListItem.countDocuments({ userId });
    const result = { items, page, limit, total };
    await redis.set(key, JSON.stringify(result), 'EX', config_1.default.cacheTtl);
    return result;
};
exports.listMyItems = listMyItems;
//# sourceMappingURL=mylist.service.js.map