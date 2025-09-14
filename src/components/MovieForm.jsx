//MovieForm.jsx//

import React, { useState } from "react";


// -----------------------------
function MovieForm({ onAddMovie }) {
  // État pour chaque champ de l'input
  const [title, setTitle] = useState(""); // titre du film
  const [director, setDirector] = useState(""); // nom du réalisateur
  const [poster, setPoster] = useState(""); // url de l'affiche

  // Fonction déclenchée quand on soumet le formulaire
  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le rechargement de la page

    // Validation très simple : tous les champs doivent être remplis
    if (!title.trim() || !director.trim() || !poster.trim()) {
      return; // on sort si un champ est vide
    }

    // On transmet l'objet film au parent
    onAddMovie({ title, director, poster });

    // On vide les champs pour que l'utilisateur puisse ajouter un autre film
    setTitle("");
    setDirector("");
    setPoster("");
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2 className="movie-form__title">
        <i className="ri-film-line" aria-hidden="true"></i>
        Ajouter un film
      </h2>

      {/* Champ Titre */}
      <label htmlFor="title">Titre</label>
      <input
        id="title"
        type="text"
        placeholder="Ex: Inception"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      {/* Champ Réalisateur */}
      <label htmlFor="director">Réalisateur</label>
      <input
        id="director"
        type="text"
        placeholder="Ex: Christopher Nolan"
        value={director}
        onChange={(e) => setDirector(e.target.value)}
        required
      />

      {/* Champ URL Poster */}
      <label htmlFor="poster">URL de l'affiche</label>
      <input
        id="poster"
        type="url"
        placeholder="https://exemple.com/poster.jpg"
        value={poster}
        onChange={(e) => setPoster(e.target.value)}
        pattern="https?://.+" // accepte seulement http ou https
        required
      />

      {/* Bouton d'envoi */}
      <button type="submit" className="movie-form__btn">
        <i className="ri-add-line" aria-hidden="true"></i> Ajouter
      </button>
    </form>
  );
}

export default MovieForm;