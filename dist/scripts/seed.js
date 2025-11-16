"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_model_1 = require("../models/user.model");
const movie_model_1 = require("../models/movie.model");
const tvshow_model_1 = require("../models/tvshow.model");
const mylist_model_1 = require("../models/mylist.model");
const redis_1 = require("../config/redis");
dotenv_1.default.config();
async function seed() {
    try {
        console.log("🚀 Starting seed...");
        // ---- CONNECT TO MONGODB ----
        await mongoose_1.default.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB connected");
        // ---- CLEAN OLD DATA ----
        await user_model_1.UserModel.deleteMany({});
        await movie_model_1.MovieModel.deleteMany({});
        await tvshow_model_1.TVShowModel.deleteMany({});
        await mylist_model_1.MyListModel.deleteMany({});
        // ---- CONNECT + RESET REDIS ----
        await redis_1.redisClient.connect();
        await redis_1.redisClient.flushAll();
        console.log("♻️ Redis flushed");
        // ---- CREATE USER ----
        const user = await user_model_1.UserModel.create({
            id: "user123",
            username: "demoUser",
            preferences: {
                favoriteGenres: ["Action", "Drama"],
                dislikedGenres: ["Romance"],
            },
            watchHistory: [],
        });
        // ---- CREATE MOVIES ----
        const movies = await movie_model_1.MovieModel.insertMany([
            {
                id: "m1",
                title: "Action Movie",
                description: "A thrilling action movie",
                genres: ["Action"],
                releaseDate: new Date(),
                director: "John Doe",
                actors: ["Actor 1"],
            },
            {
                id: "m2",
                title: "Comedy Movie",
                description: "A fun comedy movie",
                genres: ["Comedy"],
                releaseDate: new Date(),
                director: "Jane Doe",
                actors: ["Actor A"],
            },
        ]);
        // ---- CREATE TV SHOWS ----
        const shows = await tvshow_model_1.TVShowModel.insertMany([
            {
                id: "s1",
                title: "Drama Show",
                description: "An emotional drama series",
                genres: ["Drama"],
                episodes: [
                    {
                        episodeNumber: 1,
                        seasonNumber: 1,
                        releaseDate: new Date(),
                        director: "Director X",
                        actors: ["Actor Y"],
                    },
                ],
            },
        ]);
        // ---- ADD AN ITEM TO MYLIST (Mongo + Redis) ----
        await mylist_model_1.MyListModel.create({
            userId: user.id,
            itemId: "m1",
            type: "movie",
            addedAt: new Date(),
        });
        await redis_1.redisClient.zAdd(`mylist:${user.id}`, [
            {
                score: Date.now(),
                value: "m1",
            },
        ]);
        console.log("🌱 Seed completed successfully!");
        process.exit(0);
    }
    catch (err) {
        console.error("❌ Seeding failed:", err);
        process.exit(1);
    }
}
seed();
//# sourceMappingURL=seed.js.map