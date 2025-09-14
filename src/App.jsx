//App.jsx//
import React, { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";

function App() {
  // État local qui stocke la liste des films saisis par l'utilisateur
  const [movies, setMovies] = useState([]);

  // Fonction appelée par MovieForm quand l'utilisateur valide un nouveau film
  const handleAddMovie = (movie) => {
    // On ajoute le nouveau film à la fin du tableau, de façon immuable
    setMovies((prevMovies) => [...prevMovies, movie]);
  };

  return (
    <main>
      <h1>Mes films préférés</h1>
      {/* Formulaire de saisie */}
      <MovieForm onAddMovie={handleAddMovie} />

      {/* Affichage de la liste */}
      <MovieList movies={movies} />
    </main>
  );
}

export default App;
