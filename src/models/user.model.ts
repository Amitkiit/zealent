import { Schema, model } from 'mongoose';


const UserSchema = new Schema({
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


export const User = model('User', UserSchema);