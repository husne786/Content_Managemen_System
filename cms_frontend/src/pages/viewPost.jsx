// ViewPost.jsx
import React, { useState, useEffect } from 'react';
import AdminPageNav from '../components/AdminPagenav';
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const ViewPost = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/getallposts");

        // Handle both possible response shapes
        const postsArray = Array.isArray(data)
          ? data
          : data?.posts || data?.data || [];

        setPosts(postsArray);
      } catch (err) {
        console.error("Error fetching posts:", err);
        const errorMsg = err.response?.data?.message || "Failed to load posts. Is backend running?";
        setError(errorMsg);
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="view-posts-page">
      <AdminPageNav />

      <h1 className="my-4 text-center">All Posts</h1>

      {loading ? (
        <div className="text-center my-5">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : error ? (
        <p className="text-danger text-center fs-5">{error}</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-muted fs-5">
          No posts available yet. Go to "Add Post" to create one!
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
            padding: '1rem',
            maxWidth: '1400px',
            margin: '0 auto'
          }}
        >
          {posts.map((post) => (
            <Card key={post._id || Math.random()} className="shadow-sm h-100">
              <Card.Body>
                <Card.Title className="mb-3">{post.title || "Untitled"}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  By {post.author || "Anonymous"}
                </Card.Subtitle>
                <Card.Text style={{ whiteSpace: 'pre-wrap' }}>
                  {post.content || "No content"}
                </Card.Text>
                {post.createdAt && (
                  <Card.Text>
                    <small className="text-muted">
                      Posted on: {new Date(post.createdAt).toLocaleString()}
                    </small>
                  </Card.Text>
                )}
              </Card.Body>
            </Card>
          ))}
        </div>
      )}

      <ToastContainer position="top-right" autoClose={4000} />
    </div>
  );
};

export default ViewPost;