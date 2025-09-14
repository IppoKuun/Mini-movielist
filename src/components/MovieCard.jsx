// MovieCard
import React from "react";


// -----------------------------
// MovieCard
// -----------------------------
// Affiche une seule "carte" film :
//  • l'affiche (poster)
//  • le titre
//  • le réalisateur
// -----------------------------

function MovieCard({ movie }) {
  // 👉 On extrait les valeurs pour plus de lisibilité
  const { title, director, poster } = movie;

  return (
    <article className="movie-card">
      {/* Image du poster (on ajoute loading="lazy" pour les perfs) */}
      <img src={poster} alt={`Affiche du film ${title}`} loading="lazy" />

      {/* Titre du film */}
      <h2>{title}</h2>

      {/* Réalisateur */}
      <p className="director">Réalisé par {director}</p>
    </article>
  );
}

export default MovieCard;
