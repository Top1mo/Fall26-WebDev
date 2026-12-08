const express = require("express");
const mongoose = require("mongoose");
const Post = require("../models/Post");

const router = express.Router();

// Helper to validate MongoDB ObjectId before querying
function isValidId(id, res) {
    if (!mongoose.isValidObjectId(id)) {
        res.status(400).json({ error: "Invalid post ID format" });
        return false;
    }
    return true;
}

// 1. Upload a post (POST /posts)
router.post("/", async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({ error: "Both title and content are required" });
        }

        const newPost = await Post.create({ title, content });
        console.log(`Added new post: ${JSON.stringify(newPost)}`);
        res.status(201).json(newPost);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Read all posts (GET /posts)
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Read a single post by ID (GET /posts/:id)
router.get("/:id", async (req, res) => {
    if (!isValidId(req.params.id, res)) return;

    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).send("Post not found");
        }
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Edit a post (PUT /posts/:id)
router.put("/:id", async (req, res) => {
    if (!isValidId(req.params.id, res)) return;

    try {
        const updateData = {};
        if (req.body.title !== undefined) updateData.title = req.body.title;
        if (req.body.content !== undefined) updateData.content = req.body.content;

        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedPost) {
            return res.status(404).send("Post not found");
        }

        console.log(`Updated post ${req.params.id}: ${JSON.stringify(updatedPost)}`);
        res.json(updatedPost);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. Delete a post (DELETE /posts/:id)
router.delete("/:id", async (req, res) => {
    if (!isValidId(req.params.id, res)) return;

    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id);
        if (!deletedPost) {
            return res.status(404).send("Post not found");
        }

        console.log(`Deleted post: ${JSON.stringify(deletedPost)}`);
        res.send("Post deleted successfully");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 6. Add a comment to a post (POST /posts/:id/comments)
router.post("/:id/comments", async (req, res) => {
    if (!isValidId(req.params.id, res)) return;

    try {
        const text = req.body.text || req.body.content;
        if (!text) {
            return res.status(400).json({ error: "Comment text is required" });
        }

        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).send("Post not found");
        }

        post.comments.push({ text });
        await post.save();

        const addedComment = post.comments[post.comments.length - 1];
        console.log(`Added comment to post ${req.params.id}: ${JSON.stringify(addedComment)}`);
        res.status(201).json(addedComment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 7. Read post comments (GET /posts/:id/comments)
router.get("/:id/comments", async (req, res) => {
    if (!isValidId(req.params.id, res)) return;

    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).send("Post not found");
        }

        res.json(post.comments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
