const express = require("express");
const Post = require("../models/Post.js");
const router = express.Router();

//create post 
router.post("/", async (req, res) => {
    const { title, content } = req.body;
    const post = await Post.create({ title, content });
    res.json(post);
});
//get all posts
router.get("/", async (req, res) => {
    const posts = (await Post.find().sort({ createdAt: -1 }));
    res.json(posts);
})

//get single post 
router.get("/:id", async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.json(post);
});
module.exports = router;
