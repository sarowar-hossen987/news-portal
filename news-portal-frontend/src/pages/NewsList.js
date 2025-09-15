import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function NewsList() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/news");
        setNews(res.data);
      } catch (err) {
        alert(err.response?.data?.message || "Something went wrong");
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">All News</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((item) => (
          <Link
            key={item._id}
            to={`/news/${item._id}`}
            className="p-4 border rounded shadow hover:shadow-lg transition"
          >
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.content.substring(0, 100)}...</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
