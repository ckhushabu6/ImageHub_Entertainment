import { useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);

    try {
      await api.post("/images/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Image uploaded");
      setTitle("");
      setFile(null);
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: "400px", margin: "50px auto" }}>
        <h2>Upload Image</h2>
        <form onSubmit={handleUpload}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
          <button type="submit">Upload</button>
        </form>
      </div>
    </div>
  );
}
