import React, { useState, useEffect } from "react";
import AdminPageNav from "../components/AdminPagenav";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Spinner from "react-bootstrap/Spinner";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const UpdateTitle = () => {
  const [posts, setPosts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/getallposts"
        );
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
    fetchPosts();
  }, []);

  const handleSelect = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    const found = posts.find((p) => p._id === id || p.id === id);
    setNewTitle(found?.title || "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedId) {
      toast.error("Please select a post");
      return;
    }
    if (!newTitle.trim()) {
      toast.error("Title cannot be empty");
      return;
    }

    setUpdating(true);
    try {
      await axios.put(
        `http://localhost:5000/api/updatepost/${selectedId}`,
        { title: newTitle }
      );
      toast.success("Title updated successfully!");
      setTimeout(() => navigate("/view-posts"), 1500);
    } catch (err1) {
      try {
        await axios.post("http://localhost:5000/api/updatetitle", {
          id: selectedId,
          title: newTitle,
        });
        toast.success("Title updated successfully!");
        setTimeout(() => navigate("/view-posts"), 1500);
      } catch (err2) {
        const msg =
          err2.response?.data?.message ||
          err1.response?.data?.message ||
          "Failed to update title. Check backend API.";
        toast.error(msg);
      }
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="add-post-page">
      <AdminPageNav />
      <h1 className="my-4 text-center">Update Title</h1>

      <div
        id="form-container"
        className="container"
        style={{ maxWidth: "700px" }}
      >
        {loading ? (
          <div className="text-center my-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <Form id="form" onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Select Post</Form.Label>
              <Form.Select
                value={selectedId}
                onChange={handleSelect}
                required
              >
                <option value="">-- Choose a post --</option>
                {posts.map((p) => (
                  <option key={p._id || p.id} value={p._id || p.id}>
                    {p.title || "Untitled"} (by {p.author || "Unknown"})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>New Title</Form.Label>
              <Form.Control
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter new title"
                required
              />
            </Form.Group>

            <div
              id="button-container"
              className="d-flex justify-content-center gap-3"
            >
              <Button
                variant="primary"
                type="submit"
                disabled={updating || !selectedId}
              >
                {updating ? "Updating..." : "Update Title"}
              </Button>
              <Button
                variant="outline-secondary"
                type="button"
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

export default UpdateTitle;