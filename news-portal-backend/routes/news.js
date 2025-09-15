const express = require("express");
const News = require("../models/News");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ CREATE news
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, category, image } = req.body;
    const news = new News({ title, content, category, image, author: req.user.id });
    await news.save();
    res.status(201).json({ message: "News created successfully", news });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// ✅ GET logged-in user's news (must be BEFORE "/:id")
router.get("/my-news", authMiddleware, async (req, res) => {
  try {
    const userNews = await News.find({ author: req.user.id }).sort({ createdAt: -1 });
    res.json(userNews);
  } catch (err) {
    console.error("Error fetching my news:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// ✅ GET all news
router.get("/", async (req, res) => {
  try {
    const newsList = await News.find().populate("author", "name email").sort({ createdAt: -1 });
    res.json(newsList);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// ✅ GET single news by ID
router.get("/:id", async (req, res) => {
  try {
    const news = await News.findById(req.params.id).populate("author", "name email");
    if (!news) return res.status(404).json({ message: "News not found" });
    res.json(news);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// ✅ UPDATE news
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });
    if (news.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    const { title, content, category, image } = req.body;
    news.title = title || news.title;
    news.content = content || news.content;
    news.category = category || news.category;
    news.image = image || news.image;

    await news.save();
    res.json({ message: "News updated successfully", news });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// ✅ DELETE news
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });
    if (news.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    await news.deleteOne();
    res.json({ message: "News deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;
