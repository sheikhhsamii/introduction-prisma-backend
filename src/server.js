import express from "express";
import dotenv from "dotenv";
import movieRoutes from "./routes/movie-routes.js";
import authRoutes from "./routes/auth-routes.js";
import watchlistRoutes from "./routes/watchlist-routes.js";
import { connectDB, disconnectDB } from "./config/db.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);

const PORT = process.env.PORT || 5001;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} ✅`);
});

process.on("unhandledRejection", (err) => {
  console.log(err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

process.on("uncaughtException", (err) => {
  console.log(err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

process.on("SIGTERM", () => {
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});
