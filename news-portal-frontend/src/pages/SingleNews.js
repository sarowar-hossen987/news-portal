import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function SingleNews() {
  const { id } = useParams();
  const [news, setNews] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/news/${id}`);
        setNews(res.data);
      } catch (err) {
        alert(err.response?.data?.message || "Something went wrong");
      }
    };
    fetchNews();
  }, [id]);

  if (!news) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-4 text-blue-600">{news.title}</h2>
      <p className="text-gray-700">{news.content}</p>
    </div>
  );
}
