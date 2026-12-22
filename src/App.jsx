import { useState } from "react";
import { Routes, Route, Link, NavLink, useParams, useNavigate } from "react-router-dom";
import { recettes } from "./data";
import { useStockage, Carte, Favoris, Ajouter, APropos } from "./Pages";
import { Chargement, Hero, Menu, Panier } from "./Shop";
import { Logo, Animations, Contact } from "./Extras";

function Accueil({ ajouter, recherche, toutes, favoris, basculer }) {
  const liste = toutes.filter((r) => r.titre.toLowerCase().includes(recherche.toLowerCase()));
  return (
    <>
      <Hero />
      <Menu ajouter={ajouter} />
      <main>
        <h2>Moroccan Recipes</h2>
        <div className="grille">
          {liste.map((r) => <Carte key={r.id} r={r} favoris={favoris} basculer={basculer} />)}
        </div>
        {liste.length === 0 && <p>No recipe found.</p>}
      </main>
    </>
  );
}

function Recette({ toutes, favoris, basculer }) {
  const { id } = useParams();
  const r = toutes.find((x) => x.id === id);
  if (!r) return <main><p>Page not found.</p></main>;
  return (
    <main>
      <Link to="/">← Back</Link>
      <h2>{r.titre}</h2>
      {r.image && <img className="grande" src={r.image} alt={r.titre} />}
      <button onClick={() => basculer(r.id)}>{favoris.includes(r.id) ? "♥ Remove from favorites" : "♡ Add to favorites"}</button>
      {r.ingredients ? (
        <>
          <p>{r.description}</p>
          <h3>Ingredients</h3>
          <ul>{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
          <h3>Method</h3>
          <ol>{r.etapes.map((e) => <li key={e}>{e}</li>)}</ol>
        </>
      ) : <p>Recipe coming soon.</p>}
    </main>
  );
}

function Formulaire({ inscription }) {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  function envoyer(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    if (inscription && d.get("password") !== d.get("confirm")) {
      return setMessage("Passwords do not match.");
    }
    navigate("/");
  }
  return (
    <main>
      <form onSubmit={envoyer}>
        <h2>{inscription ? "Register" : "Login"}</h2>
        {inscription && <label>Name<input name="name" required /></label>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        {inscription && (
          <>
            <label>Confirm password<input name="confirm" type="password" required /></label>
            <label className="case"><input type="checkbox" required /> I agree to the Terms and Conditions</label>
          </>
        )}
        <p role="alert">{message}</p>
        <button>{inscription ? "Submit" : "Login"}</button>
      </form>
    </main>
  );
}

export default function App() {
  const [recherche, setRecherche] = useState("");
  const navigate = useNavigate();
  const [ajoutees, setAjoutees] = useStockage("recettes");
  const [favoris, setFavoris] = useStockage("favoris");
  const toutes = [...recettes, ...ajoutees];
  const basculer = (id) =>
    setFavoris(favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]);
  const commun = { toutes, favoris, basculer };
  const [panier, setPanier] = useStockage("panier");
  const [ouvert, setOuvert] = useState(false);
  const changer = (id, n) => setPanier((p) => {
    const q = (p.find((l) => l.id === id)?.q || 0) + n;
    if (q <= 0) return p.filter((l) => l.id !== id);
    return p.some((l) => l.id === id) ? p.map((l) => (l.id === id ? { id, q } : l)) : [...p, { id, q }];
  });
  const ajouter = (id) => { changer(id, 1); setOuvert(true); };
  return (
    <>
      <Chargement />
      <Animations />
      <header>
        <Link to="/" className="logo"><Logo /></Link>
        <input type="search" placeholder="Search" value={recherche}
          onChange={(e) => { setRecherche(e.target.value); navigate("/"); }} />
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/jus">Juices</NavLink>
          <NavLink to="/favoris">Favorites ({favoris.length})</NavLink>
          <NavLink to="/ajouter">Add recipe</NavLink>
          <NavLink to="/a-propos">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
        <button className="sac" onClick={() => setOuvert(true)}>🛍 {panier.reduce((t, l) => t + l.q, 0)}</button>
      </header>
      <Routes>
        <Route path="/" element={<Accueil ajouter={ajouter} recherche={recherche} {...commun} />} />
        <Route path="/recette/:id" element={<Recette {...commun} />} />
        <Route path="/favoris" element={<Favoris {...commun} />} />
        <Route path="/ajouter" element={<Ajouter ajouter={(r) => setAjoutees([...ajoutees, r])} />} />
        <Route path="/a-propos" element={<APropos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/menu" element={<Menu key="menu" ajouter={ajouter} />} />
        <Route path="/jus" element={<Menu key="jus" seulement="Jus" ajouter={ajouter} />} />
        <Route path="/login" element={<Formulaire key="login" />} />
        <Route path="/register" element={<Formulaire key="register" inscription />} />
        <Route path="*" element={<main><p>Page not found.</p></main>} />
      </Routes>
      <footer>
        <div><b>YumYum</b><p>Moroccan food, cooked and shared.</p></div>
        <div><b>Sections</b><p><Link to="/menu">Menu</Link><br /><Link to="/a-propos">About</Link><br /><Link to="/contact">Contact</Link></p></div>
        <div><b>Information</b><p>salmabng075@gmail.com<br />Agadir, Maroc</p></div>
        <div><b>Opening hours</b><p>Mon to Fri: 9:00 - 21:00<br />Sat: 10:00 - 22:00<br />Sun: closed</p></div>
      </footer>
      {ouvert && <Panier panier={panier} changer={changer} fermer={() => setOuvert(false)} />}
    </>
  );
}
