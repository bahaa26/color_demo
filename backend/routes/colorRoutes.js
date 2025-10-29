import express from "express";
import { Color, UserColor } from "../models/index.js";

const router = express.Router();

// ✅ Get all colors
router.get("/colors", async (req, res) => {
  try {
    const colors = await Color.findAll({ order: [["id", "ASC"]] });
    res.json(colors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch colors" });
  }
});

// ✅ Get user’s selected colors
router.get("/user-colors/:id", async (req, res) => {
  try {
    const userColor = await UserColor.findByPk(req.params.id);
    if (!userColor) return res.status(404).json({ message: "Not found" });
    res.json(userColor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching user colors" });
  }
});

// ✅ Save selected color IDs
router.post("/user-colors/:id", async (req, res) => {
  try {
    const { selected_colors } = req.body;
    let userColor = await UserColor.findByPk(req.params.id);

    if (userColor) {
      userColor.selected_colors = selected_colors;
      await userColor.save();
    } else {
      userColor = await UserColor.create({ id: req.params.id, selected_colors });
    }

    res.json({ message: "Saved successfully", userColor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save" });
  }
});

export default router;
