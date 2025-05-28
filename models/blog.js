const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// SCHEMA THAT DEFINES THE STRUCTURE OF DATA WE ARE WORKING WITH Eg THE TYPES
const blogSchema = new Schema(
   {
      title: {
         type: String,
         required: true,
      },
      snippet: {
         type: String,
         required: true,
      },
      body: {
         type: String,
         required: true,
      },
   },
   { timestamps: true }
);

const Blog = mongoose.model('Blogs', blogSchema);
module.exports = Blog;
