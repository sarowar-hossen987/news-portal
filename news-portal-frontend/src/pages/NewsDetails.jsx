import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BASE_URL = "http://localhost:5000"; // অথবা live backend URL

export default function NewsDetails() {
  const { id } = useParams();
  const [news, setNews] = useState(null);

  useEffect(() => {
    const fetchNewsDetails = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/news/${id}`);
        setNews(res.data);
      } catch (err) {
        console.log("Error fetching news details:", err);
      }
    };
    fetchNewsDetails();
  }, [id]);

  if (!news) {
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">{news.title}</h2>
      <p className="text-gray-600 mb-6">
        By {news.author?.name || "Unknown"} |{" "}
        {new Date(news.createdAt).toLocaleDateString()}
      </p>
      <div className="text-lg text-gray-800 leading-relaxed">
        {news.content}
      </div>
    </div>
  );
}
