const express = require("express");
const app = express();

app.use(express.json());

// SIMPLE DATA (no DB needed)
const centres = [
  {
    name: "Pune",
    slug: "pune",
    description: "Pune campus with modern infrastructure and industry exposure",
    programs: ["B.Tech", "BBA", "M.Tech"]
  },
  {
    name: "Mumbai",
    slug: "mumbai",
    description: "Mumbai campus focused on business and finance",
    programs: ["MBA", "B.Com"]
  }
];

// ROUTE 1: GET ALL CENTRES
app.get("/api/centres", (req, res) => {
  res.json(centres);
});

// ROUTE 2: GET SINGLE CENTRE
app.get("/api/centres/:slug", (req, res) => {
  const centre = centres.find(c => c.slug === req.params.slug);

  if (!centre) {
    return res.status(404).json({ message: "Centre not found" });
  }

  res.json(centre);
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});