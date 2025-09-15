// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [news, setNews] = useState([]);
  const [editUser, setEditUser] = useState({ name: "", email: "", password: "" });
  const [editingNews, setEditingNews] = useState(null); // কোন news edit হচ্ছে

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
        setEditUser({ name: res.data.name, email: res.data.email, password: "" });
      } catch (err) {
        console.error("Error fetching user:", err.response?.data || err.message);
      }
    };

    const fetchNews = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/news/my-news", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setNews(res.data);
      } catch (err) {
        console.error("Error fetching news:", err.response?.data || err.message);
      }
    };

    if (token) {
      fetchUser();
      fetchNews();
    }
  }, [token]);

  // ✅ Profile Update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        "http://localhost:5000/api/users/me",
        { ...editUser },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Profile updated successfully");
    } catch (err) {
      console.error("Error updating profile:", err.response?.data || err.message);
    }
  };

  // ✅ Delete news
  const handleDeleteNews = async (id) => {
    if (!window.confirm("Are you sure you want to delete this news?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/news/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNews(news.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error deleting news:", err.response?.data || err.message);
    }
  };

  // ✅ Save Edited News
  const handleUpdateNews = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/news/${editingNews._id}`,
        editingNews,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNews(
        news.map((item) => (item._id === editingNews._id ? editingNews : item))
      );
      setEditingNews(null); // modal বন্ধ করা
    } catch (err) {
      console.error("Error updating news:", err.response?.data || err.message);
    }
  };

  return (
    <div className="container mx-auto px-4 my-10">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">My Dashboard</h2>

      {/* Profile Section */}
      {user ? (
        <div className="mb-10 p-6 border rounded-lg shadow bg-white">
          <h3 className="text-2xl font-semibold mb-4">My Profile</h3>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <input
              type="text"
              value={editUser.name}
              onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
              className="w-full p-2 border rounded"
              placeholder="Name"
            />
            <input
              type="email"
              value={editUser.email}
              onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
              className="w-full p-2 border rounded"
              placeholder="Email"
            />
            <input
              type="password"
              value={editUser.password}
              onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
              className="w-full p-2 border rounded"
              placeholder="New Password"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Update Profile
            </button>
          </form>
        </div>
      ) : (
        <p className="text-gray-600 mb-10">Loading profile...</p>
      )}

      {/* My News Section */}
      <h3 className="text-2xl font-semibold mb-4">My News</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {news.length > 0 ? (
          news.map((item) => (
            <div key={item._id} className="p-4 border rounded-lg shadow bg-white">
              <h4 className="font-bold text-lg">{item.title}</h4>
              <p className="text-gray-600">{item.content.substring(0, 100)}...</p>
              <div className="mt-4 flex space-x-2">
                <button
                  className="bg-yellow-400 px-3 py-1 rounded"
                  onClick={() => setEditingNews(item)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => handleDeleteNews(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600">You have not published any news yet.</p>
        )}
      </div>

      {/* ✅ Edit News Modal */}
      {editingNews && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h3 className="text-xl font-bold mb-4">Edit News</h3>
            <form onSubmit={handleUpdateNews} className="space-y-4">
              <input
                type="text"
                value={editingNews.title}
                onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
                className="w-full p-2 border rounded"
                placeholder="Title"
              />
              <textarea
                value={editingNews.content}
                onChange={(e) => setEditingNews({ ...editingNews, content: e.target.value })}
                className="w-full p-2 border rounded"
                rows="4"
                placeholder="Content"
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingNews(null)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
