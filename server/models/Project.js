import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    tech: [{ type: String }],
    image: { type: String, required: true },
    problem: String,
    approach: String,
    stack: String,
    results: String,
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
