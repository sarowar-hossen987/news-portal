import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [userNews, setUserNews] = useState([]);
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const token = localStorage.getItem("token");

  // Fetch user profile + news
  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await axios.get("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(profileRes.data);
        setFormData({ name: profileRes.data.name, email: profileRes.data.email, password: "" });

        const newsRes = await axios.get("http://localhost:5000/api/news/my-news", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserNews(newsRes.data);
      } catch (err) {
        alert(err.response?.data?.message || "Failed to load data");
      }
    };
    fetchData();
  }, [token]);

  // Update profile
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        "http://localhost:5000/api/users/me",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Profile updated successfully");
      setProfile({ name: formData.name, email: formData.email });
      setEditMode(false);
      setFormData({ ...formData, password: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

  // Delete news
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this news?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/news/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserNews(userNews.filter((news) => news._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete news");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">My Dashboard</h2>

      {/* Profile Section */}
      <div className="mb-10 p-6 border rounded-lg shadow">
        <h3 className="text-2xl font-semibold mb-4">My Profile</h3>

        {!profile ? (
          <p>Loading profile...</p>
        ) : !editMode ? (
          <div>
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <button
              onClick={() => setEditMode(true)}
              className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              placeholder="New Password (optional)"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* My News Section */}
      <div>
        <h3 className="text-2xl font-semibold mb-4">My News</h3>
        {userNews.length === 0 ? (
          <p>You have not published any news yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userNews.map((news) => (
              <div
                key={news._id}
                className="p-4 border rounded shadow hover:shadow-lg transition"
              >
                <h3 className="font-bold text-xl mb-2">{news.title}</h3>
                <p className="text-gray-600">
                  {news.content.substring(0, 100)}...
                </p>
                <div className="flex gap-2 mt-4">
                  <Link
                    to={`/edit-news/${news._id}`}
                    className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(news._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
