import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  auth0Id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  score: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
});

export default mongoose.models.User || mongoose.model('User', userSchema);