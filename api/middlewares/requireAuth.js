import jwt from "jsonwebtoken";

export default function requireAuth(req, res, next) {
  try {
    const auth = req.header("Authorization") || "";
    const [scheme, token] = auth.split(" ");
    if (scheme !== "Bearer" || !token)
      return res.status(401).json({ message: "Token no provisto" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.auth = { email: payload.email };
    next();
  } catch {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}
