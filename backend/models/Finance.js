import mongoose from 'mongoose';

const financeSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  transactions: [
    {
      type: {
        type: String,
        enum: ['income', 'expense'],
        required: true,
      },
      amount: {
        type: Number,
        required: true,
      },
      category: {
        type: String,
        required: true,
      },
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],
}, {
  timestamps: true,
});

export default mongoose.model('Finance', financeSchema);
