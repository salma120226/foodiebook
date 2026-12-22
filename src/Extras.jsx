import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { WHATSAPP } from "./Shop";

export function Logo() {
  return (
    <span className="marque">
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#D9A45B" />
        <path className="vapeur" d="M21 8q-3 3 0 6M28 8q-3 3 0 6" stroke="#17100C" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M11 33Q17 26 22 17h4q5 9 11 16Z" fill="#17100C" />
        <circle cx="24" cy="16" r="3" fill="#17100C" />
        <path d="M8 35h32q-4 7-16 7T8 35Z" fill="#9E2A2B" />
      </svg>
      Yum<em>Yum</em>
    </span>
  );
}

// Animations d'apparition au scroll + bouton "retour en haut"
export function Animations() {
  const { pathname } = useLocation();
  const [haut, setHaut] = useState(false);

  useEffect(() => {
    const vue = new IntersectionObserver((entrees) => entrees.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); vue.unobserve(e.target); }
    }));
    const observer = () => document.querySelectorAll(".carte, .section h2, .info, main form").forEach((el) => {
      if (!el.classList.contains("visible")) { el.classList.add("apparait"); vue.observe(el); }
    });
    observer();
    const changements = new MutationObserver(observer);
    changements.observe(document.getElementById("root"), { childList: true, subtree: true });
    window.scrollTo(0, 0);
    return () => { vue.disconnect(); changements.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    const suivre = () => setHaut(window.scrollY > 400);
    window.addEventListener("scroll", suivre);
    return () => window.removeEventListener("scroll", suivre);
  }, []);

  return haut ? <button className="monter" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button> : null;
}

export function Contact() {
  const jour = new Date().getDay();
  const heure = new Date().getHours();
  const ouvert = jour >= 1 && jour <= 5 ? heure >= 9 && heure < 21 : jour === 6 && heure >= 10 && heure < 22;

  function envoyer(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    const message = `Salam, I am ${d.get("nom")} (${d.get("email")}).\n${d.get("message")}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <main>
      <h2 className="titre">Contact us</h2>
      <p>A question or a special order? Write to us.</p>
      <div className="contact">
        <div>
          <a className="info" href="tel:+212604054954">📞 <span><b>Phone</b><br />+212 6 04 05 49 54</span></a>
          <a className="info" href="mailto:salmabng075@gmail.com">✉️ <span><b>Email</b><br />salmabng075@gmail.com</span></a>
          <div className="info">📍 <span><b>Address</b><br />Agadir, Maroc</span></div>
          <div className="info">🕘 <span><b>{ouvert ? "🟢 Open now" : "🔴 Closed now"}</b><br />Mon–Fri 9:00–21:00, Sat 10:00–22:00</span></div>
        </div>
        <form onSubmit={envoyer}>
          <label>Name<input name="nom" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button>Send on WhatsApp</button>
        </form>
      </div>
    </main>
  );
}
