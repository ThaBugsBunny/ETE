import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  bookmarkedIdeas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Idea' }],
  votedIdeas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Idea' }],
}, { timestamps: true })

export default mongoose.model('User', userSchema)
