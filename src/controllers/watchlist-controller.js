import { prisma } from "../config/db.js";

export const addToWatchlist = async (req, res) => {
  try {
    const { movieId, status, rating, notes } = req.body;
    //STEP 1: Check if movie exists
    const movie = await prisma.movie.findUnique({
      where: {
        id: movieId,
      },
    });
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }
    //STEP 2: Check if movie is already in watchlist
    const existingWatchlistItem = await prisma.watchlistItem.findUnique({
      where: {
        userId_movieId: {
          userId: req.user.id,
          movieId,
        },
      },
    });
    if (existingWatchlistItem) {
      return res.status(400).json({ error: "Movie already in watchlist" });
    }
    //STEP 3: Add movie to watchlist
    const watchlistItem = await prisma.watchlistItem.create({
      data: {
        userId: req.user.id,
        movieId,
        status,
        rating,
        notes,
      },
    });
    //STEP 4: Return watchlist item
    res.status(201).json({
      message: "Movie added to watchlist",
      watchlistItem,
    });
  } catch (error) {
    console.error("Error adding to watchlist:", error);
    res.status(500).json({ error: "Failed to add to watchlist" });
  }
};

export const removeFromWatchlist = async (req, res) => {
  const { id } = req.params;
  try {
    //STEP 1: Check if watchlist item exists
    const watchlistItem = await prisma.watchlistItem.findUnique({
      where: {
        id,
      },
    });
    if (!watchlistItem) {
      return res.status(404).json({ error: "Movie not found in watchlist" });
    }
    //STEP 2: Check if user is authorized to remove movie from watchlist
    if (watchlistItem.userId !== req.user.id) {
      return res
        .status(401)
        .json({ error: "Not authorized to remove movie from watchlist" });
    }
    //STEP 3: Remove movie from watchlist
    const deletedWatchlistItem = await prisma.watchlistItem.delete({
      where: {
        id,
      },
    });
    res.status(200).json({
      message: "Movie removed from watchlist",
      deletedWatchlistItem,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to remove from watchlist" });
  }
};
