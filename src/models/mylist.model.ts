import { Schema, model } from 'mongoose';


// Each entry represents a single content item saved by a user.
// Content can be Movie or TVShow; we store a type for clarity.
const MyListItemSchema = new Schema({
userId: { type: Schema.Types.ObjectId, required: true, index: true },
contentId: { type: String, required: true },
contentType: { type: String, enum: ['Movie', 'TVShow'], required: true },
createdAt: { type: Date, default: Date.now }
});


// Prevent duplicates at DB-level (user + contentId unique)
MyListItemSchema.index({ userId: 1, contentId: 1 }, { unique: true });


export const MyListItem = model('MyListItem', MyListItemSchema);