import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function AdminPageNav() {
  return (
    <Navbar id="nav-container" expand="lg">
      <Container fluid className="px-4">
        <Navbar.Brand href="/admin-dashboard" className="d-flex align-items-center">
          <img
            style={{ height: "50px", width: "50px", borderRadius: "50%" }}
            src="https://c8.alamy.com/compfr/dnp0df/le-logo-de-votre-blog-bulle-blogger-bloggers-blogging-website-dnp0df.jpg"
            alt="logo"
          />
          <h3>Ayan's Blogs</h3>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-4">
            <Nav.Link href="/admin-dashboard">Home</Nav.Link>
            <Nav.Link href="/add-post">Add Post</Nav.Link>
            <Nav.Link href="/view-posts">View Post Details</Nav.Link>
            <NavDropdown title="Operations" id="basic-nav-dropdown">
              <NavDropdown.Item href="/edit-post">Edit Post</NavDropdown.Item>
              <NavDropdown.Item href="/delete-post">Delete Post</NavDropdown.Item>
              <NavDropdown.Item href="/update-posts">Update Post Details</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/update-title">Update Title</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>

        <div className="btn btn-primary ms-auto">
          <a href="/signin">
            Sign-Out{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-box-arrow-right"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"
              />
              <path
                fillRule="evenodd"
                d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"
              />
            </svg>
          </a>
        </div>
      </Container>
    </Navbar>
  );
}

export default AdminPageNav;