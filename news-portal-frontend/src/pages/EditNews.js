import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BASE_URL = "http://localhost:5000";

export default function EditNews() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/news/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch (err) {
        alert(err.response?.data?.message || "Failed to fetch news");
      }
    };
    fetchNews();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("You must be logged in to edit news!");
      navigate("/login");
      return;
    }

    try {
      await axios.put(
        `${BASE_URL}/api/news/${id}`,
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("News updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update news");
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-8 rounded shadow-md w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
          Edit News
        </h2>

        <label className="block mb-2 font-semibold">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        <label className="block mb-2 font-semibold">Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 mb-6 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows="6"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Update News
        </button>
      </form>
    </div>
  );
}
