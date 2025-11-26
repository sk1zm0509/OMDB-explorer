import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const searchMovies = async (title) => {
  const res = await API.get(`/search?title=${title}`);
  return res.data;
};

export const getMovieDetails = async (id) => {
  const res = await API.get(`/movie/${id}`);
  return res.data;
};
