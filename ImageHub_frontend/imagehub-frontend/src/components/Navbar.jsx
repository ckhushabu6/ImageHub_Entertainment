import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#007bff", color: "white" }}>
      <Link to="/dashboard" style={{ marginRight: "10px", color: "white" }}>
        Dashboard
      </Link>
      <Link to="/upload" style={{ marginRight: "10px", color: "white" }}>
        Upload
      </Link>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
