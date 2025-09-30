const { Blog, blogs } = require("../models/blogModel");

// create blog
const createBlog = (req, res) => {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newBlog = new Blog(title, content, author);
    blogs.push(newBlog);

    res.status(201).json({ message: "Blog created successfully", blog: newBlog });
};

// get all the blogs
const getAllBlogs = (req, res) => {
    res.json({ message: "All blogs fetched successfully", blogs });
};

// get single blog
const getBlogById = (req, res) => {
    const blog = blogs.find((b) => b.id === parseInt(req.params.id));
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.json({ message: "Blog fetched successfully", blog });
};

// update blog
const updateBlog = (req, res) => {
    const blog = blogs.find((b) => b.id === parseInt(req.params.id));
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const { title, content } = req.body;
    if (title) blog.title = title;
    if (content) blog.content = content;

    res.json({ message: "Blog updated successfully", blog });
};

// delete blog
const deleteBlog = (req, res) => {
    const blogIndex = blogs.findIndex((b) => b.id === parseInt(req.params.id));
    if (blogIndex === -1) return res.status(404).json({ message: "Blog not found" });

    blogs.splice(blogIndex, 1);
    res.json({ message: "Blog deleted successfully" });
};

module.exports = { createBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog };
