// backend/server.js
import express from "express";
import cors from "cors";
import sequelize from "./sequelize.js";
import colorRoutes from "./routes/colorRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", colorRoutes);

sequelize
  .authenticate()
  .then(() => console.log("✅ DB Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
