import express from "express";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "../controllers/watchlist-controller.js";
import { authMiddleware } from "../middleware/auth-middleware.js";
import { validateRequest } from "../middleware/validate-request.js";
import { addToWatchlistSchema } from "../validators/watchList-validators.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  validateRequest(addToWatchlistSchema),
  addToWatchlist
);
router.delete("/:id", authMiddleware, removeFromWatchlist);
export default router;
