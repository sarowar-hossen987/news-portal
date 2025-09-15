// src/pages/Contact.jsx
import React, { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setStatus("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to send message. Try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 my-10">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Contact Us</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold">Get in Touch</h3>
          <p className="text-gray-600">
            Have questions or feedback? Fill out the form and we’ll get back to you.
          </p>
          <div>
            <p><strong>📍 Address:</strong> Dhaka, Bangladesh</p>
            <p><strong>📞 Phone:</strong> +880 1234 567 890</p>
            <p><strong>✉️ Email:</strong> support@newsportal.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 p-6 border rounded-lg shadow bg-white"
        >
          <div>
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-gray-700">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              required
              className="w-full p-2 border rounded"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Send Message
          </button>
          {status && <p className="mt-2 text-gray-600">{status}</p>}
        </form>
      </div>

      {/* Map Section */}
      <div className="my-12">
        <h3 className="text-2xl font-semibold mb-4">Find Us</h3>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.424118545143!2d90.41251821430385!3d23.83712239168292"
          width="100%"
          height="350"
          allowFullScreen=""
          loading="lazy"
          className="rounded-lg shadow"
        ></iframe>
      </div>
    </div>
  );
}
