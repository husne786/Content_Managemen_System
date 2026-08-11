const Post = require("../model/PostModel");

// add post controller
const addPost = async (req, res) => {
  try {
    const { title, author, content, tags = [], imageSrc = [] } = req.body;

    if (!title?.trim() || !author?.trim() || !content?.trim()) {
      return res.status(400).json({ message: "Title, author and content are required" });
    }

    const newPost = new Post({
      title,
      author,
      content,
      tags,
      imageSrc,
    });

    const savedPost = await newPost.save();

    res.status(201).json({
      message: "Post inserted successfully",
      post: savedPost,
    });
  } catch (error) {
    console.error("Add post error:", error);
    res.status(500).json({
      message: "Failed to insert post details",
      error: error.message,
    });
  }
};

// edit post 
const editPostDetails = async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          title: req.body.title,
          author: req.body.author,
          content: req.body.content,
          tags: req.body.tags || [],
          imageSrc: req.body.imageSrc || [],
        },
      },
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found - check post ID" });
    }

    res.status(200).json({ message: "Post details updated", post: updatedPost });
  } catch (err) {
    console.error("Update post error:", err);
    res.status(500).json({ message: "Failed to update post", error: err.message });
  }
};

// edit title only 
const editTitle = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title?.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const updated = await Post.findByIdAndUpdate(
      req.params.post_id,
      { title },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Post not found - check post ID" });
    }

    res.status(200).json({ message: "Post title updated", post: updated });
  } catch (error) {
    console.error("Update title error:", error);
    res.status(500).json({ message: "Failed to update title", error: error.message });
  }
};

// get all posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    res.status(200).json(posts);           
    
  } catch (error) {
    console.error("Get posts error:", error);
    res.status(500).json({ message: "Failed to fetch posts", error: error.message });
  }
};

// delete post
const deletePost = async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Delete post error:", error);
    res.status(500).json({ message: "Failed to delete post", error: error.message });
  }
};

module.exports = {
  addPost,
  editPostDetails,
  getAllPosts,
  editTitle,
  deletePost,
};