import React, { useState, useEffect } from "react";
import AdminPageNav from "../components/AdminPagenav";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Spinner from "react-bootstrap/Spinner";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";

const UpdatePost = () => {
  const [posts, setPosts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [postDetails, setPostDetails] = useState({
    title: "",
    author: "",
    content: "",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/getallposts");
        const postsArray = Array.isArray(data)
          ? data
          : data?.posts || data?.data || [];
        setPosts(postsArray);

        const idFromUrl = searchParams.get("id");
        if (idFromUrl) {
          const found = postsArray.find(
            (p) => p._id === idFromUrl || p.id === idFromUrl
          );
          if (found) {
            setSelectedId(found._id || found.id);
            setPostDetails({
              title: found.title || "",
              author: found.author || "",
              content: found.content || "",
            });
          }
        }
      } catch {
        toast.error("Failed to load posts");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [searchParams]);

  const handleSelectPost = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    const found = posts.find((p) => p._id === id || p.id === id);
    if (found) {
      setPostDetails({
        title: found.title || "",
        author: found.author || "",
        content: found.content || "",
      });
    } else {
      setPostDetails({ title: "", author: "", content: "" });
    }
  };

  const handleChange = (e) => {
    setPostDetails({ ...postDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedId) {
      toast.error("Please select a post to update");
      return;
    }
    if (
      !postDetails.title.trim() ||
      !postDetails.author.trim() ||
      !postDetails.content.trim()
    ) {
      toast.error("All fields are required");
      return;
    }

    setUpdating(true);
    try {
      await axios.put(
        `http://localhost:5000/api/updatepost/${selectedId}`,
        postDetails
      );
      toast.success("Post updated successfully!");
      setTimeout(() => navigate("/view-posts"), 1500);
    } catch (err1) {
      try {
        await axios.post("http://localhost:5000/api/updatepost", {
          id: selectedId,
          ...postDetails,
        });
        toast.success("Post updated successfully!");
        setTimeout(() => navigate("/view-posts"), 1500);
      } catch (err2) {
        const msg =
          err2.response?.data?.message ||
          err1.response?.data?.message ||
          "Failed to update post. Check backend API.";
        toast.error(msg);
      }
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="add-post-page">
      <AdminPageNav />
      <h1 className="my-4 text-center">Update Post Details</h1>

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
              <Form.Label>Select Post to Update</Form.Label>
              <Form.Select
                value={selectedId}
                onChange={handleSelectPost}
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

            <Form.Group as={Col} className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                name="title"
                type="text"
                value={postDetails.title}
                onChange={handleChange}
                placeholder="Post title"
                required
              />
            </Form.Group>

            <Form.Group as={Col} className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control
                name="author"
                type="text"
                value={postDetails.author}
                onChange={handleChange}
                placeholder="Author name"
                required
              />
            </Form.Group>

            <Form.Group as={Col} className="mb-4">
              <Form.Label>Content</Form.Label>
              <Form.Control
                name="content"
                as="textarea"
                rows={6}
                value={postDetails.content}
                onChange={handleChange}
                placeholder="Post content"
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
                {updating ? "Updating..." : "Update Post"}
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

export default UpdatePost;