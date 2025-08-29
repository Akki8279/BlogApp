import { Router } from "express";
import Post from "../models/Post.js";
import { authRequired } from "../middleware/authMiddleware.js";

const router = Router();

// List posts (newest first)
router.get("/", async (_req, res) => {
  const posts = await Post.find().populate("author", "username").sort({ createdAt: -1 });
  res.json({ posts });
});

// Create post
router.post("/", authRequired, async (req, res) => {
  const { title, content } = req.body;
  if (!title?.trim() || !content?.trim())
    return res.status(400).json({ message: "Title and content required" });

  const post = await Post.create({ title, content, author: req.user.id });
  const populated = await post.populate("author", "username");
  res.status(201).json({ post: populated });
});

// Get one post
router.get("/:id", async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author", "username");
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({ post });
});

// Update post
router.put("/:id", authRequired, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (post.author.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  await post.save();
  const populated = await post.populate("author", "username");
  res.json({ post: populated });
});

// Delete a post
router.delete("/:id", authRequired, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Ensure user owns the post
    if (post.author.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await Post.findByIdAndDelete(req.params.id); // safer
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting post", error: err.message });
  }
});



// Get posts of current user
router.get("/user/me/list", authRequired, async (req, res) => {
  const posts = await Post.find({ author: req.user.id }).sort({ createdAt: -1 });
  res.json({ posts });
});

export default router;