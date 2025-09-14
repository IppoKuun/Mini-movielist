//MovieList.jsx//

import React from "react";
import MovieCard from "./MovieCard";


// -----------------------------
// MovieList
// -----------------------------
// Reçoit la prop "movies" (tableau d'objets { title, director, poster })
// S'il n'y a aucun film on affiche un petit message.
// Sinon on mappe chaque film vers un <MovieCard/>.
// -----------------------------

function MovieList({ movies }) {
  if (!movies || movies.length === 0) {
    // Message simple quand la liste est vide
    return <p className="empty">Aucun film pour l'instant…</p>;
  }

  return (
    <ul className="movie-list">
      {movies.map((movie, idx) => (
        <li key={idx}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}

export default MovieList;
