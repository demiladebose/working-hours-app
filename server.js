const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware: allow only Mon–Fri, 9:00–17:00
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // Sunday=0, Monday=1, ... Saturday=6
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send("<h1>Sorry! Our service is only available Mon–Fri, 9 to 17.</h1>");
  }
}

app.use(workingHours);

// Serve static CSS
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
