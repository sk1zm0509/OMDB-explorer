import { searchMovies, getMovieDetails } from "../services/omdbService.js";

export const search = async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) return res.status(400).json({ error: "Title is required" });

    const result = await searchMovies(title);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const details = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await getMovieDetails(id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
