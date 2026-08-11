// AddPost.jsx
import React, { useState } from 'react';
import AdminPageNav from '../components/AdminPagenav';
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddPost = () => {
  const [postDetails, setPostDetails] = useState({
    title: "",
    author: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setPostDetails({ ...postDetails, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setPostDetails({
      title: "",
      author: "",
      content: "",
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!postDetails.title.trim() || !postDetails.author.trim() || !postDetails.content.trim()) {
      toast.error("All fields are required!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await axios.post("http://localhost:5000/api/addpost", postDetails);

      toast.success("Post added successfully!");

      setPostDetails({
        title: "",
        author: "",
        content: "",
      });

      setTimeout(() => {
        navigate("/view-posts");
      }, 1800);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to add post";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-post-page">
      <AdminPageNav />
      
      <h1 className="my-4 text-center">Add New Post</h1>

      <div id="form-container" className="container" style={{ maxWidth: '700px' }}>
        <Form id="form" onSubmit={handleSubmit}>
          <Form.Group as={Col} controlId="formGridTitle" className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              name="title"
              onChange={handleChange}
              type="text"
              placeholder="Enter post title"
              value={postDetails.title}
              required
            />
          </Form.Group>

          <Form.Group as={Col} controlId="formGridAuthor" className="mb-3">
            <Form.Label>Author</Form.Label>
            <Form.Control
              name="author"
              onChange={handleChange}
              type="text"
              placeholder="Enter author name"
              value={postDetails.author}
              required
            />
          </Form.Group>

          <Form.Group as={Col} controlId="formGridContent" className="mb-4">
            <Form.Label>Content</Form.Label>
            <Form.Control
              name="content"
              onChange={handleChange}
              as="textarea"
              rows={6}
              placeholder="Write your post content here..."
              value={postDetails.content}
              required
            />
          </Form.Group>

          <div id="button-container" className="d-flex justify-content-center gap-3">
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Post"}
            </Button>

            <Button
              variant="outline-secondary"
              type="button"
              onClick={handleReset}
              disabled={loading}
            >
              Reset
            </Button>
          </div>

          {error && (
            <p className="text-danger text-center mt-3">{error}</p>
          )}
        </Form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AddPost;