import fs from 'fs';
import csv from 'csv-parser';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Company from './models/Company.js';

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aichatbot', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => {
  console.error('Connection error', err);
  process.exit(1);
});

const results = [];

fs.createReadStream('data.csv')
  .pipe(csv())
  .on('data', (data) => {
    // Parse numeric fields
    results.push({
      company: data.company.trim(),
      year: parseInt(data.year, 10),
      revenue: parseFloat(data.revenue),
      net_income: parseFloat(data.net_income),
      expenses: parseFloat(data.expenses),
      assets: parseFloat(data.assets),
      liabilities: parseFloat(data.liabilities),
    });
  })
  .on('end', async () => {
    try {
      await Company.insertMany(results);
      console.log(`Successfully inserted ${results.length} companies into the database.`);
    } catch (error) {
      console.error('Error inserting data:', error);
    } finally {
      mongoose.connection.close();
    }
  });
