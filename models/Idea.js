import mongoose from 'mongoose'

const ideaSchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 5, maxlength: 120, trim: true },
  problemStatement: { type: String, required: true, minlength: 15, maxlength: 500, trim: true },
  description: { type: String, required: true, trim: true },
  domain: { type: String, required: true, trim: true },
  technologies: { type: [String], required: true },
  expectedImpact: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Submitted', 'Under Review', 'Approved', 'Prototype', 'Implemented'], default: 'Submitted' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  votes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

export default mongoose.model('Idea', ideaSchema)
