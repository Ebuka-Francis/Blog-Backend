// const { MongoClient, ServerApiVersion } = require('mongodb');
// const dotenv = require('dotenv');

// dotenv.config();
// const uri = process.env.MONGODB_URL;

// const client = new MongoClient(uri);

// async function connectDb() {
//    try {
//       // Connect the client to the server (optional starting in v4.7)
//       await client.connect();
//       // Send a ping to confirm a successful connection
//       console.log('db connected');
//    } catch (err) {
//       console.log(err);
//    } finally {
//       // Ensures that the client will close when you finish/error
//       await client.close();
//    }
// }

// module.exports = { connectDb };

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const uri = process.env.MONGODB_URL;

async function connectDb() {
   try {
      await mongoose.connect(uri);
      console.log('✅ Connected to MongoDB with Mongoose');
   } catch (err) {
      console.error('❌ MongoDB connection error:', err);
   }
}

module.exports = { connectDb };
