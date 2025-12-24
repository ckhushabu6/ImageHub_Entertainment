import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await api.get("/images/my-images");
      setImages(res.data);
    } catch (err) {
      alert("Failed to fetch images");
    }
  };

  return (
    <div>
      <Navbar />
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>My Images</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "15px",
          padding: "20px",
        }}
      >
        {images.map((img) => (
          <div key={img._id} style={{ textAlign: "center" }}>
            <img
              src={`http://localhost:5000/${img.imageUrl}`}
              alt="uploaded"
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <p>{img.isPublic ? "Public" : "Private"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
