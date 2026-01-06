const express = require("express");
const server = express();
const path = require('path')
const PORT = 3002;

// express middleware
server.use(express.static(path.join(__dirname, "public"))); //fetching static files
server.use(express.json()); //parsing json

// ___controllers____

// home page controller
homePageController = (req, res) => {
  const homePageFilePath = path.join(__dirname, "public", "index.html");
  res.sendFile(homePageFilePath);
};

// add book controller
addBookController = (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
   return res.status(400).json({ message: "both title and author fields are required" });
  }
  res
    .status(201)
    .json({ message: `${title} book by ${author}  added successfully` });
};

// routes
// homepage route
server.get("/", homePageController);

//add book route
server.post("/add-book", addBookController);

// listen
server.listen(PORT, () => {
  console.log(`💻server listening on port ${PORT}`);
});
