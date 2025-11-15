import express from "express";
import crypto from "crypto";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4000;

app.post("/api/generate_token", (req, res) => {
  const token = crypto.randomBytes(32).toString("hex");

  res.json({
    message: "Token created",
    token,
  });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
