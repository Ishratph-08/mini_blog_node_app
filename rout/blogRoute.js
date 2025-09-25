const express = require("express");
const router = express.Router();

// Dummy blog data
let blogs = [
  { _id: 1, title: "First Blog", description: "This is the first blog description." },
  { _id: 2, title: "Second Blog", description: "This is the second blog description." }
];

// INDEX - all blogs
router.get("/blogs", (req, res) => {
  res.render("blogs/index", { layout: "../layout", blogs });
});

// CREATE form
router.get("/blogs/create", (req, res) => {
  res.render("blogs/create", { layout: "../layout" });
});

// CREATE - save blog
router.post("/blogs/create", (req, res) => {
  const { title, description } = req.body;
  const newBlog = { _id: blogs.length + 1, title, description };
  blogs.push(newBlog);
  res.redirect("/blogs");
});

// VIEW
router.get("/blogs/view/:id", (req, res) => {
  const blog = blogs.find(b => b._id == req.params.id);
  if (!blog) return res.send("Blog not found!");
  res.render("blogs/view", { layout: "../layout", blog });
});

// EDIT form
router.get("/blogs/edit/:id", (req, res) => {
  const blog = blogs.find(b => b._id == req.params.id);
  if (!blog) return res.send("Blog not found!");
  res.render("blogs/edit", { layout: "../layout", blog });
});

// EDIT - update
router.post("/blogs/edit/:id", (req, res) => {
  const { title, description } = req.body;
  const blog = blogs.find(b => b._id == req.params.id);
  if (!blog) return res.send("Blog not found!");
  blog.title = title;
  blog.description = description;
  res.redirect("/blogs");
});

// DELETE
router.post("/blogs/delete/:id", (req, res) => {
  blogs = blogs.filter(b => b._id != req.params.id);
  res.redirect("/blogs");
});

module.exports = router;
