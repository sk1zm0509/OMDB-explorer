import axios from "axios";
import { OMDB_KEY } from "../config/env.js";

const apiClient = axios.create({
  baseURL: "https://www.omdbapi.com/"
});

export const fetchFromOMDB = async (params) => {
  return await apiClient.get("/", {
    params: {
      ...params,
      apikey: OMDB_KEY
    }
  });
};
