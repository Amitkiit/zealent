"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const UserSchema = new mongoose_1.Schema({
    username: { type: String, required: true, unique: true },
    preferences: {
        favoriteGenres: [{ type: String }],
        dislikedGenres: [{ type: String }]
    },
    watchHistory: [
        {
            contentId: { type: String },
            watchedOn: { type: Date },
            rating: { type: Number }
        }
    ]
});
exports.User = (0, mongoose_1.model)('User', UserSchema);
//# sourceMappingURL=user.model.js.map