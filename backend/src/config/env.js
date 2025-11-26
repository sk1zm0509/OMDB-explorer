import dotenv from "dotenv";
dotenv.config();

export const OMDB_KEY = process.env.OMDB_API_KEY;
export const PORT = process.env.PORT || 5000;
