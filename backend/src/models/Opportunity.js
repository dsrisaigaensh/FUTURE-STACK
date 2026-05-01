import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    link: {
      type: String,
      default: '',
    },
    deadline: {
      type: Date,
      required: [true, 'Please provide a deadline'],
    },
    category: {
      type: String,
      enum: ['internship', 'hackathon', 'job'],
      required: true,
    },
    status: {
      type: String,
      enum: ['wishlist', 'applied', 'shortlisted', 'selected', 'rejected'],
      default: 'wishlist',
    },
    notes: {
      type: String,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Opportunity', opportunitySchema);
