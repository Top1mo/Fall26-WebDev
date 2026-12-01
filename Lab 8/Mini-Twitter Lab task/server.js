const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to parse JSON payloads (Slide 27)
app.use(express.json());

// In-memory data store using JavaScript arrays and objects (Slide 28, 30)
const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// Root endpoint to verify server is running (Slide 24)
app.get("/", (req, res) => {
    res.send("Mini-Twitter REST API is running!");
});

// 1. Upload a post (POST /posts) - Slide 29
app.post("/posts", (req, res) => {
    const post = {
        id: nextPostId++,
        title: req.body["title"],
        content: req.body["content"],
        comments: []
    };

    console.log(`Adding this new post ${JSON.stringify(post)}`);
    posts.push(post);
    console.log(`Posts: ${JSON.stringify(posts)}`);

    res.status(201).json(post);
});

// 2. Read all posts (GET /posts) - Lab 7 Slide 11, 15
app.get("/posts", (req, res) => {
    res.json(posts);
});

// 3. Read a single post by ID (GET /posts/:id) - Slide 26
app.get("/posts/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post);
});

// 4. Edit a post (PUT /posts/:id) - Lab 7 Slide 11, 15
app.put("/posts/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    if (req.body["title"]) {
        post.title = req.body["title"];
    }
    if (req.body["content"]) {
        post.content = req.body["content"];
    }

    console.log(`Updated post ${postId}: ${JSON.stringify(post)}`);
    res.json(post);
});

// 5. Delete a post (DELETE /posts/:id) - Lab 7 Slide 11, 15
app.delete("/posts/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const index = posts.findIndex(p => p.id === postId);

    if (index === -1) {
        return res.status(404).send("Post not found");
    }

    const deleted = posts.splice(index, 1);
    console.log(`Deleted post: ${JSON.stringify(deleted)}`);
    res.send("Post deleted successfully");
});

// 6. Add a comment to a post (POST /posts/:id/comments) - Lab 7 Slide 15
app.post("/posts/:id/comments", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    const comment = {
        id: nextCommentId++,
        text: req.body["text"] || req.body["content"]
    };

    post.comments.push(comment);
    console.log(`Added comment to post ${postId}: ${JSON.stringify(comment)}`);
    res.status(201).json(comment);
});

// 7. Read post comments (GET /posts/:id/comments) - Lab 7 Slide 15
app.get("/posts/:id/comments", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post.comments);
});

// Start the server (Slide 24, 29)
const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${server.address().port}`);
});

server.on("error", (err) => {
    if (err.code === "EADDRINUSE" || err.code === "EACCES") {
        console.log(`Port ${PORT} is unavailable (${err.code}), attempting fallback port 3001...`);
        const fallback = app.listen(3001, () => {
            console.log(`Server running on http://localhost:${fallback.address().port}`);
        });
    } else {
        throw err;
    }
});

module.exports = app;
