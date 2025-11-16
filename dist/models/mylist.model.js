"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyListItem = void 0;
const mongoose_1 = require("mongoose");
// Each entry represents a single content item saved by a user.
// Content can be Movie or TVShow; we store a type for clarity.
const MyListItemSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, required: true, index: true },
    contentId: { type: String, required: true },
    contentType: { type: String, enum: ['Movie', 'TVShow'], required: true },
    createdAt: { type: Date, default: Date.now }
});
// Prevent duplicates at DB-level (user + contentId unique)
MyListItemSchema.index({ userId: 1, contentId: 1 }, { unique: true });
exports.MyListItem = (0, mongoose_1.model)('MyListItem', MyListItemSchema);
//# sourceMappingURL=mylist.model.js.map