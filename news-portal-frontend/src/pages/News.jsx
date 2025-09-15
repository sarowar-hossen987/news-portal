import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BASE_URL = "http://localhost:5000"; // অথবা live backend URL

export default function News() {
  const [newsList, setNewsList] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/news`);
        setNewsList(res.data);
      } catch (err) {
        console.log("Error fetching news:", err);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">All News</h2>

      {newsList.length === 0 ? (
        <p className="text-gray-500">No news available.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsList.map((news) => (
            <div
              key={news._id}
              className="p-4 border rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="font-bold text-xl mb-2">{news.title}</h3>
              <p className="text-gray-600">
                {news.content.substring(0, 120)}...
              </p>
              <Link
                to={`/news/${news._id}`}
                className="text-blue-600 mt-3 inline-block hover:underline"
              >
                Read More
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
