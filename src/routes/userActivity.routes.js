// src/routes/userActivity.routes.js
import { Router } from "express";
import {
  createActivity,
  getActivities,
  getActivityById,
  deleteActivity,
  getMyActivities,
} from "../controllers/userActivity.controller.js";
import { authRequired } from "../middlewares/auth.js";

const router = Router();

// List (admin panel ke liye public rakh sakte ho; prod me guard lagao)
router.get("/", getActivities);
router.get("/:id", getActivityById);

// Current user feed (auth required)
router.get("/me/feed", authRequired, getMyActivities);

// Create/Delete (usually auth)
router.post("/", authRequired, createActivity);
router.delete("/:id", authRequired, deleteActivity);

export default router;
