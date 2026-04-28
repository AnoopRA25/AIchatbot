import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  company: {
    type: String,
    required: true,
    trim: true,
  },
  year: {
    type: Number,
    required: true,
  },
  revenue: {
    type: Number,
    required: true,
  },
  net_income: {
    type: Number,
    required: true,
  },
  expenses: {
    type: Number,
    required: true,
  },
  assets: {
    type: Number,
    required: true,
  },
  liabilities: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Company', companySchema);
