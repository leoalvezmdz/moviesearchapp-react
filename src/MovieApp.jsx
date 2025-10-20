import React, { useState } from "react";

export const MovieApp = () => {
  const [search, setSearch] = useState("");
  const [movieList, setMovieList] = useState([]);

  const URL = `https://api.themoviedb.org/3/search/movie`;
  const API_KEY = "YOUR API KEY";

  const handleInputChange = ({ target }) => {
    setSearch(target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchMovies();
    console.log(search);
  };

  const fetchMovies = async () => {
    try {
      const response = await fetch(`${URL}?query=${search}&api_key=${API_KEY}&language=es-ES`);
      const data = await response.json();
      setMovieList(data.results);
      console.log(data.results);
    } catch (error) {
      console.error("Hubo un error: ", error);
    }
  };

  return (
    <div className="container">
      <h1>Buscador de películas</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Escribí una película"
          value={search}
          onChange={handleInputChange}
        />
        <button type="submit" className="btn" onSubmit={handleSubmit}>
          Buscar
        </button>
      </form>
      {movieList && (
        <div className="movie-list">
          {movieList.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.title}
              />
              <h2>{movie.title}</h2>
              <p>{movie.overview}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
