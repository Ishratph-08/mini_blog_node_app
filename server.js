// server.js
const express = require("express");
const path = require("path");
const layout = require("express-ejs-layouts");

const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // static files (css, js, images)

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(layout);
app.set("layout", "layout"); // default layout views/layout.ejs

// Global user (for navbar)
app.use((req, res, next) => {
  res.locals.user = null; // পরে এখানে session থেকে user বসানো যাবে
  next();
});

// Routes
const userRoute = require("./rout/userRoute");
const blogRoute = require("./rout/blogRoute");

app.use("/users", userRoute);
app.use("/blogs", blogRoute);

// Home route
app.get("/", (req, res) => {
  res.render("index", { title: "Welcome to Mini Blog" });
});

// 404 page
app.use((req, res) => {
  res.status(404).render("404", { layout: "layout", title: "Page Not Found" });
});

// Server Start
app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
