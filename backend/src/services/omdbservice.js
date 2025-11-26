import cache from "../config/cache.js";
import { fetchFromOMDB } from "../utils/apiClient.js";

export const searchMovies = async (query) => {
  const cacheKey = `search_${query}`;
  const cached = cache.get(cacheKey);

  if (cached) return cached;

  const response = await fetchFromOMDB({ s: query });
  cache.set(cacheKey, response.data);

  return response.data;
};

export const getMovieDetails = async (id) => {
  const cacheKey = `movie_${id}`;
  const cached = cache.get(cacheKey);

  if (cached) return cached;

  const response = await fetchFromOMDB({ i: id, plot: "full" });
  cache.set(cacheKey, response.data);

  return response.data;
};
