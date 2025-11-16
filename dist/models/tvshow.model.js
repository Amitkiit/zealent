"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TVShow = void 0;
const mongoose_1 = require("mongoose");
const EpisodeSchema = new mongoose_1.Schema({
    episodeNumber: Number,
    seasonNumber: Number,
    releaseDate: Date,
    director: String,
    actors: [String]
});
const TVShowSchema = new mongoose_1.Schema({
    title: String,
    description: String,
    genres: [String],
    episodes: [EpisodeSchema]
});
exports.TVShow = (0, mongoose_1.model)('TVShow', TVShowSchema);
//# sourceMappingURL=tvshow.model.js.map