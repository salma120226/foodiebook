import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
export function useStockage(cle) {
  const [valeur, setValeur] = useState(() => {
    try { return JSON.parse(localStorage.getItem(cle)) || []; } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch { /* stockage indisponible */ }
  }, [cle, valeur]);
  return [valeur, setValeur];
}

export function Carte({ r, favoris, basculer }) {
  return (
    <article className="carte">
      <Link to={`/recette/${r.id}`}>
        {r.image ? <img src={r.image} alt={r.titre} /> : <div className="vide">🍲</div>}
        <span>{r.titre}</span>
      </Link>
      <button className="coeur" aria-label="Favorite" onClick={() => basculer(r.id)}>
        {favoris.includes(r.id) ? "♥" : "♡"}
      </button>
    </article>
  );
}

export function Favoris({ toutes, favoris, basculer }) {
  const liste = toutes.filter((r) => favoris.includes(r.id));
  return (
    <main>
      <h2>My favorites</h2>
      {liste.length === 0 && <p>No favorites yet. <Link to="/">Browse recipes</Link> and tap ♡.</p>}
      <div className="grille">
        {liste.map((r) => <Carte key={r.id} r={r} favoris={favoris} basculer={basculer} />)}
      </div>
    </main>
  );
}

export function Ajouter({ ajouter }) {
  const navigate = useNavigate();
  function envoyer(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    const lignes = (nom) => d.get(nom).split("\n").map((l) => l.trim()).filter(Boolean);
    const id = `perso-${Date.now()}`;
    ajouter({
      id,
      titre: d.get("titre"),
      image: d.get("image"),
      description: d.get("description"),
      ingredients: lignes("ingredients"),
      etapes: lignes("etapes"),
    });
    navigate(`/recette/${id}`);
  }
  return (
    <main>
      <form onSubmit={envoyer}>
        <h2>Add your recipe</h2>
        <label>Title<input name="titre" required /></label>
        <label>Image link (optional)<input name="image" type="url" /></label>
        <label>Description<textarea name="description" required /></label>
        <label>Ingredients (one per line)<textarea name="ingredients" rows="5" required /></label>
        <label>Steps (one per line)<textarea name="etapes" rows="5" required /></label>
        <button>Publish</button>
      </form>
    </main>
  );
}

export function APropos() {
  return (
    <main>
      <h2>About YumYum</h2>
      <p>YumYum is an interactive online cookbook about Moroccan food: cook from listed recipes,
        write your own and keep your favorites.</p>
      <p>Made by Salma Benaguessim.</p>
    </main>
  );
}
