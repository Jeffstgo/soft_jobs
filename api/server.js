import express from "express";
import cors from "cors";
import "dotenv/config.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import requireCredentials from "./middlewares/requireCredentials.js";
import requireAuth from "./middlewares/requireAuth.js";
import errorHandler from "./middlewares/errorHandler.js";
import {
  createUser,
  getUserByEmail,
  getUserPublicByEmail,
} from "./queries/users.js";

const app = express();
app.use(cors());
app.use(express.json());


app.post(
  "/usuarios",
  requireCredentials(["email", "password", "rol", "lenguage"]),
  async (req, res, next) => {
    try {
      const { email, password, rol, lenguage } = req.body;

      const exists = await getUserByEmail(email);
      if (exists)
        return res.status(409).json({ message: "El email ya está registrado" });

      const hash = await bcrypt.hash(password, 10);
      const user = await createUser({ email, password: hash, rol, lenguage });

      return res.status(201).json(user);
    } catch (err) {
      next(err);
    }
  }
);


app.post(
  "/login",
  requireCredentials(["email", "password"]),
  async (req, res, next) => {
    try {
      const { email, password } = req.body;

      const user = await getUserByEmail(email);
      if (!user)
        return res.status(401).json({ message: "Credenciales inválidas" });

      const ok = await bcrypt.compare(password, user.password);
      if (!ok)
        return res.status(401).json({ message: "Credenciales inválidas" });

      const token = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES || "1h",
      });
      return res.json({ token });
    } catch (err) {
      next(err);
    }
  }
);


app.get("/usuarios", requireAuth, async (req, res, next) => {
  try {
    const { email } = req.auth;
    const user = await getUserPublicByEmail(email);
    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado" });
    return res.json([user]); 
  } catch (err) {
    next(err);
  }
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`SoftJobs API escuchando en :${PORT}`));
