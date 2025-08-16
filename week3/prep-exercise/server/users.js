import newDatabase from "./database.js";
import { hash, compare } from "bcrypt";
import jsonwebtoken from "jsonwebtoken";

// Change this boolean to true if you wish to keep your
// users between restart of your application
const isPersistent = true;
const database = newDatabase({ isPersistent });

// Create middlewares required for routes defined in app.js
// export const register = async (req, res) => {};
export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ message: "username and password are reuired" });
      return;
    }
    const hashedPassword = await hash(password, 12);
    console.log(hashedPassword);
    const newUser = { username, password: hashedPassword };
    const storedUser = database.create(newUser);
    res.status(201).json({
      id: storedUser.id,
      username: storedUser.username,
      hashedPassword,
    });
  } catch (err) {
    res.status(500).json({ message: "internal server Error" });
  }
};
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ message: "username and password are required" });
      return;
    }
    const user = database.getByUsername(username);
    if (!user) {
      res.status(401).json({ message: "Invalid username or password" });
      return;
    }
    const checkPassword = compare(password, user.password);
    if (!checkPassword) {
      res.status(401).json({ message: "Invalid username or password" });
      return;
    }
    const Secret =
      "gjfo4i675939bhned1234i9tghdhvjfkw[ckeiy90486ufh38840ghdvvnweor96``2i8fhvb";
    const token = jsonwebtoken.sign({ id: user.id }, Secret);
    console.log(token);
    res.status(201).json({ token });
  } catch (err) {
    res.status(500).json({ message: "internal server Error" });
  }
};
export const profile = (req, res) => {
  const Secret =
    "gjfo4i675939bhned1234i9tghdhvjfkw[ckeiy90486ufh38840ghdvvnweor96``2i8fhvb";
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "Token is not provided" });
    return;
  }
  try {
    const decodedToken = jsonwebtoken.verify(token, Secret);
    const user = database.getById(decodedToken.id);
    res.status(200).json({ username: user.username });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "internal server Error" });
  }
};
export const logout = (req, res) => {
  res.status(204).json({ message: "successful logout " });
};

// You can also create helper functions in this file to help you implement logic
// inside middlewares
