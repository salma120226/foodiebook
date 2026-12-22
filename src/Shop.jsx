import { useEffect, useState } from "react";
import { plats } from "./plats";
import { recettes } from "./data";

export const WHATSAPP = "212604054954"; // numéro li ghadi ywslouh les commandes

const categories = {
  Plats: ["brochettes", "couscous", "tajine-poulet", "pastilla", "harira"],
  "Fast food": ["pizza", "burger", "chawarma", "sandwich"],
  Desserts: ["cheesecake", "verrines", "donuts", "glace-lotus", "crepe", "brownie", "sellou"],
  Jus: ["jus-fraise-glace", "milkshake-fraise", "jus-orange", "jus-panache", "jus-fraise", "jus-banane"],
};
const depuisRecettes = { couscous: "couscous", "tajine-poulet": "tajine", harira: "harira", sellou: "sellou" };
const produits = plats
  .map(([id, titre, prix, emoji, description, lien]) => ({
    id, titre, prix, emoji, description,
    image: lien || recettes.find((r) => r.id === depuisRecettes[id])?.image || `/images/${id}.jpg`,
    categorie: Object.keys(categories).find((c) => categories[c].includes(id)),
  }))
  .filter((p) => p.categorie);

export function Chargement() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(t);
  }, []);
  return visible ? <div className="chargement"><b>YumYum</b><i /><span>Warming up the tagine…</span></div> : null;
}

export function Hero() {
  return (
    <section className="hero">
      <div>
        <p className="tag">#Taste of Morocco</p>
        <h1>YumYum Kitchen</h1>
        <p>Cook from our recipes, or order your favorite dish in a few clicks.</p>
        <button onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>Order now</button>
      </div>
      <div className="visuel">
        <img src="/images/burger.jpg" alt="Burger" />
        <svg className="tourne" viewBox="0 0 120 120" aria-hidden="true">
          <path id="rond" d="M60 12a48 48 0 1 1-.1 0" fill="none" />
          <text><textPath href="#rond" textLength="298">FRESH FOOD • MADE WITH LOVE •</textPath></text>
        </svg>
      </div>
    </section>
  );
}

const cacher = (e) => { e.target.style.display = "none"; };

export function Menu({ ajouter, seulement }) {
  const [filtre, setFiltre] = useState(seulement || "All");
  return (
    <section id="menu" className="section">
      <div className="tete">
        <h2>{seulement ? "Fresh juices" : "Menu"}</h2>
        {!seulement && <div className="filtres">
          {["All", ...Object.keys(categories)].map((c) => (
            <button key={c} className={c === filtre ? "actif" : ""} onClick={() => setFiltre(c)}>{c}</button>
          ))}
        </div>}
      </div>
      <div className="grille">
        {produits.filter((p) => filtre === "All" || p.categorie === filtre).map((p) => (
          <article key={p.id} className={`carte plat ${p.categorie === "Jus" ? "boisson" : ""}`}>
            <div className="photo"><span>{p.emoji}</span><img src={p.image} alt={p.titre} onError={cacher} /></div>
            <h3>{p.titre}</h3>
            <p>{p.description}</p>
            <div className="bas"><strong>{p.prix} DH</strong><button onClick={() => ajouter(p.id)}>+ Add</button></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Panier({ panier, changer, fermer }) {
  const lignes = panier.map((l) => ({ ...l, ...produits.find((p) => p.id === l.id) })).filter((l) => l.titre);
  const total = lignes.reduce((s, l) => s + l.prix * l.q, 0);
  const message = `Salam, I would like to order:\n${lignes.map((l) => `${l.q} x ${l.titre}`).join("\n")}\nTotal: ${total} DH`;
  return (
    <div className="voile" onClick={fermer}>
      <aside className="panier" onClick={(e) => e.stopPropagation()}>
        <div className="tete"><h3>Your bag</h3><button onClick={fermer} aria-label="Close">✕</button></div>
        {lignes.length === 0 && <p>Your bag is empty.</p>}
        {lignes.map((l) => (
          <div key={l.id} className="ligne">
            <img src={l.image} alt="" onError={cacher} />
            <span>{l.titre}<br />{l.prix * l.q} DH</span>
            <button onClick={() => changer(l.id, -1)}>−</button>{l.q}
            <button onClick={() => changer(l.id, 1)}>+</button>
          </div>
        ))}
        <h3>Total: {total} DH</h3>
        {lignes.length > 0 && (
          <a className="bouton" target="_blank" rel="noreferrer"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}>Order on WhatsApp</a>
        )}
      </aside>
    </div>
  );
}
