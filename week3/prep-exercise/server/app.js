import express from "express";
// TODO Use below import statement for importing middlewares from users.js for your routes
// TODO import { ....... } from "./users.js";
import { register } from "./users.js";
import { login } from "./users.js";
import { profile } from "./users.js";
import { logout } from "./users.js";

let app = express();

app.use(express.json());
app.post("/register", register);
app.post("/login", login);
app.get("/profile", profile);
app.post("/logout", logout);

// Serve the front-end application from the `client` folder
app.use(express.static("client"));

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
