import mongoose from "mongoose";
import dotenv from "dotenv";
import config from "../config";

import { User } from "../models/user.model";
import { Movie } from "../models/movie.model";
import { TVShow } from "../models/tvshow.model";
import { MyListItem } from "../models/mylist.model";

import { createClient } from "redis";

dotenv.config();

async function seed() {
  try {
    console.log("🚀 Starting seed...");

    // ---- CONNECT TO MONGODB ----
    await mongoose.connect(config.mongoUri);
    console.log("✅ MongoDB connected");

    // ---- REDIS CLIENT ----
    const redisClient = createClient({
      url: config.redisUrl,
    });

    redisClient.on("error", (err) => console.error("Redis Error:", err));

    await redisClient.connect();
    await redisClient.flushAll();
    console.log("♻️ Redis flushed");

    // ---- CLEAN OLD DATA ----
    await User.deleteMany({});
    await Movie.deleteMany({});
    await TVShow.deleteMany({});
    await MyListItem.deleteMany({});

    // ---- CREATE USER ----
    const user = await User.create({
      username: "demoUser",
      preferences: {
        favoriteGenres: ["Action", "Drama"],
        dislikedGenres: ["Romance"],
      },
      watchHistory: [],
    });

    // ---- CREATE MOVIES ----
    const movies = await Movie.insertMany([
      {
        title: "Action Movie",
        description: "A thrilling action movie",
        genres: ["Action"],
        releaseDate: new Date(),
        director: "John Doe",
        actors: ["Actor 1"],
      },
      {
        title: "Comedy Movie",
        description: "A fun comedy movie",
        genres: ["Comedy"],
        releaseDate: new Date(),
        director: "Jane Doe",
        actors: ["Actor A"],
      },
    ]);

    // ---- CREATE TV SHOWS ----
    const shows = await TVShow.insertMany([
      {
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

    // ---- ADD ITEM TO MY LIST (Mongo + Redis) ----
    const firstMovieId = movies[0]._id.toString();

    await MyListItem.create({
      userId: user._id.toString(),
      itemId: firstMovieId,
      type: "movie",
      addedAt: new Date(),
    });

    await redisClient.zAdd(`mylist:${user._id}`, [
      {
        score: Date.now(),
        value: firstMovieId,
      },
    ]);

    console.log("🌱 Seed completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();
