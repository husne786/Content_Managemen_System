import React, { useState, useEffect } from "react";
import AdminPageNav from "../components/AdminPagenav";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Spinner from "react-bootstrap/Spinner";
import Card from "react-bootstrap/Card";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const DeletePost = () => {
  const [posts, setPosts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/getallposts");
      const postsArray = Array.isArray(data)
        ? data
        : data?.posts || data?.data || [];
      setPosts(postsArray);
    } catch {
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const selectedPost = posts.find(
    (p) => p._id === selectedId || p.id === selectedId
  );

  const handleDelete = async () => {
    if (!selectedId) {
      toast.error("Please select a post to delete");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${
        selectedPost?.title || "this post"
      }"? This cannot be undone.`
    );
    if (!confirmDelete) return;

    setDeleting(true);
    try {
      await axios.delete(
        `http://localhost:5000/api/deletepost/${selectedId}`
      );
      toast.success("Post deleted successfully!");
      setSelectedId("");
      await fetchPosts();
      setTimeout(() => navigate("/view-posts"), 1500);
    } catch (err1) {
      try {
        await axios.post("http://localhost:5000/api/deletepost", {
          id: selectedId,
        });
        toast.success("Post deleted successfully!");
        setSelectedId("");
        await fetchPosts();
        setTimeout(() => navigate("/view-posts"), 1500);
      } catch (err2) {
        const msg =
          err2.response?.data?.message ||
          err1.response?.data?.message ||
          "Failed to delete post. Check backend API.";
        toast.error(msg);
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="add-post-page">
      <AdminPageNav />
      <h1 className="my-4 text-center">Delete Post</h1>

      <div
        id="form-container"
        className="container"
        style={{ maxWidth: "700px" }}
      >
        {loading ? (
          <div className="text-center my-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : posts.length === 0 ? (
          <p className="text-center text-white fs-5">
            No posts available to delete.
          </p>
        ) : (
          <Form id="form">
            <Form.Group className="mb-4">
              <Form.Label>Select Post to Delete</Form.Label>
              <Form.Select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                <option value="">-- Choose a post --</option>
                {posts.map((p) => (
                  <option key={p._id || p.id} value={p._id || p.id}>
                    {p.title || "Untitled"} (by {p.author || "Unknown"})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {selectedPost && (
              <Card className="mb-4" bg="dark" text="light">
                <Card.Body>
                  <Card.Title>{selectedPost.title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    By {selectedPost.author}
                  </Card.Subtitle>
                  <Card.Text style={{ whiteSpace: "pre-wrap" }}>
                    {selectedPost.content}
                  </Card.Text>
                </Card.Body>
              </Card>
            )}

            <div
              id="button-container"
              className="d-flex justify-content-center gap-3"
            >
              <Button
                variant="danger"
                onClick={handleDelete}
                disabled={deleting || !selectedId}
              >
                {deleting ? "Deleting..." : "Delete Post"}
              </Button>
              <Button
                variant="outline-secondary"
                onClick={() => navigate("/view-posts")}
              >
                Cancel
              </Button>
            </div>
          </Form>
        )}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default DeletePost;