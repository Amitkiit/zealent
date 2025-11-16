"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Movie = void 0;
const mongoose_1 = require("mongoose");
const MovieSchema = new mongoose_1.Schema({
    title: String,
    description: String,
    genres: [String],
    releaseDate: Date,
    director: String,
    actors: [String]
});
exports.Movie = (0, mongoose_1.model)('Movie', MovieSchema);
//# sourceMappingURL=movie.model.js.map