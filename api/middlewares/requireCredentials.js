export default function requireCredentials(required = []) {
  return (req, res, next) => {
    const missing = required.filter(
      (k) => !(k in req.body) || req.body[k] === "" || req.body[k] == null
    );
    if (missing.length) {
      return res
        .status(400)
        .json({ message: `Faltan campos: ${missing.join(", ")}` });
    }
    next();
  };
}
