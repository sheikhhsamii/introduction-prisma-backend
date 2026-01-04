import express from "express";
import {
  getAllMovies,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movies.controller.js";

const router = express.Router();

router.get("/", (req, res) => getAllMovies(req, res));

router.post("/", (req, res) => createMovie(req, res));

router.put("/", (req, res) => updateMovie(req, res));

router.delete("/", (req, res) => deleteMovie(req, res));

export default router;
