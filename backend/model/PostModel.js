const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title:     { type: String, required: true, trim: true },
    author:    { type: String, required: true, trim: true },
    content:   { type: String, required: true },
    tags:      { type: [String], default: [] },
    imageSrc:  { type: [String], default: [] },
  },
  { timestamps: true }
);

const PostModel = mongoose.model("posts", postSchema);
module.exports = PostModel;