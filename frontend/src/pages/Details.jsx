import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../services/api";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      <Link className="back-btn" to="/">⬅</Link>

      <div className="details-card">
        <img src={movie.Poster} alt={movie.Title} />

        <div className="info">
          <h1>{movie.Title}</h1>
          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Director:</b> {movie.Director}</p>
          <p><b>Actors:</b> {movie.Actors}</p>
          <p><b>Plot:</b> {movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}

export default Details;
