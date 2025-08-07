const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

app.use(express.json());

app.get("/", function (req, res) {
  res.send("Hello World");
});

app.get("/blogs", async (req, res) => {
  try {
    const blogFolder = path.join(__dirname, "blogs");
    const files = await fs.readdir(blogFolder);
    const titles = await Promise.all(
      files.map(async (file) => {
        const filePath = path.join(blogFolder, file);
        const content = await fs.readFile(filePath, "utf8");
        if (!content.trim()) {
          console.warn(`Skipping empty file: ${file}`);
          return null;
        }
        const json = JSON.parse(content);
        return { title: json.title };
      })
    );
    res.json(titles);
  } catch (err) {
    console.log(err);
  }
});
app.get("/blogs/:title", (req, res) => {
  const { title } = req.params;
  const check = fs.existsSync(title);
  if (check) {
    const post = fs.readFileSync(title);
    res.send(post);
  } else {
    res.send("This post does not exist!");
  }
});
app.post("/blogs", (req, res) => {
  const { title, content } = req.body;
  fs.writeFileSync(title, content);
  res.end("ok");
});
app.patch("/blogs/:title", (req, res) => {
  const { title } = req.params;
  const { content } = req.body;
  const check = fs.existsSync(title);
  if (check) {
    fs.writeFileSync(title, content);
    res.end("updated");
  } else {
    res.end("This post does not exist!");
  }
});
app.delete("/blogs/:title", (req, res) => {
  const { title } = req.params;
  const check = fs.existsSync(title);
  if (check) {
    fs.unlinkSync(title);
    res.end("deleted");
  } else {
    res.send("This post does not exist!");
  }
});

app.listen(3000);
