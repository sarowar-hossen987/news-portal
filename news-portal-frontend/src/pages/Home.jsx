// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [topNews, setTopNews] = useState([]);
  const [latestNews, setLatestNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/news");
        const allNews = res.data;

        // Top 6 news
        setTopNews(allNews.slice(0, 6));

        // Latest news (after top 6)
        setLatestNews(allNews.slice(6, 12));
      } catch (err) {
        console.error("Error fetching news:", err.response?.data || err.message);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="container mx-auto px-4">
      {/* Hero Section */}
      <section className="text-center my-10">
        <h2 className="text-4xl font-bold text-blue-600">Welcome to News Portal</h2>
        <p className="mt-4 text-gray-600">Your trusted source for the latest news.</p>
      </section>

      {/* Top News Section */}
      <section className="my-10">
        <h3 className="text-2xl font-semibold mb-6">Top News</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {topNews.length > 0 ? (
            topNews.map((item) => (
              <div key={item._id} className="p-4 border rounded-lg shadow hover:shadow-lg transition bg-white">
                <h4 className="font-bold text-lg">{item.title}</h4>
                <p className="text-gray-600">
                  {item.content.substring(0, 100)}...
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">Loading top news...</p>
          )}
        </div>
      </section>

      {/* Latest News Section */}
      <section className="my-10">
        <h3 className="text-2xl font-semibold mb-6">Latest News</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {latestNews.length > 0 ? (
            latestNews.map((item) => (
              <div key={item._id} className="p-4 border rounded-lg shadow bg-white">
                <h4 className="font-bold">{item.title}</h4>
                <p className="text-gray-600">{item.content.substring(0, 120)}...</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">Loading latest news...</p>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="my-10">
        <h3 className="text-2xl font-semibold mb-6">Categories</h3>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="p-4 border rounded-lg bg-white shadow text-center">Politics</div>
          <div className="p-4 border rounded-lg bg-white shadow text-center">Sports</div>
          <div className="p-4 border rounded-lg bg-white shadow text-center">Technology</div>
          <div className="p-4 border rounded-lg bg-white shadow text-center">Entertainment</div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="text-center my-16 p-10 bg-blue-600 text-white rounded-lg">
        <h3 className="text-3xl font-bold mb-4">Stay Updated With Us</h3>
        <p className="mb-6">Get the latest news directly on your dashboard.</p>
        <a
          href="/register"
          className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-200"
        >
          Join Now
        </a>
      </section>
    </div>
  );
}
