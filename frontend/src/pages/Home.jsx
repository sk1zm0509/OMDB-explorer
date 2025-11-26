import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import { searchMovies } from "../services/api";

function Home() {
  const [results, setResults] = useState([]);

  const handleSearch = async (query) => {
    const response = await searchMovies(query);
    setResults(response.Search || []);
  };

  return (
    <div className="container">
      <h1> OMDB Movie Explorer</h1>
      <SearchBar onSearch={handleSearch} />
      <MovieGrid movies={results} />
    </div>
  );
}

export default Home;
