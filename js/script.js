// 1. Compteur en temps réel
const dateRencontre = new Date("2025-12-06T00:00:00");

function mettreAJourCompteur() {
  const maintenant = new Date();
  const diff = maintenant - dateRencontre;

  const elJours = document.getElementById("jours");
  if (!elJours || diff < 0) return;

  elJours.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("heures").textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").textContent = Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("secondes").textContent = Math.floor((diff / 1000) % 60);
}

mettreAJourCompteur();
setInterval(mettreAJourCompteur, 1000);

// 2. Bouton "Souvenir aléatoire"
const souvenirs = [
  {
    lieu: "Alpes • Lac de Roselend",
    titre: "La victoire au 1000 Bornes",
    texte: "Super bivouac avec vue sur le lac de Roselend… où je t'ai défoncée au 1000 Bornes sans aucune pitié.",
    img: "images/voyages/alpes/bivouacJour3Alpes.jpg"
  },
  {
    lieu: "Grèce • Naxos → Athènes",
    titre: "Le vol en ATR 72",
    texte: "Décollage depuis un aéroport plus petit qu'une maison dans un avion à hélices direction Athènes.",
    img: "images/voyages/grece/atr72grece.jpg"
  },
  {
    lieu: "Alpes • Trajet vers Annecy",
    titre: "Le prénom de l'autre là",
    texte: "Frère il me dit pas que je dis le mauvais blase aussi.",
    img: "images/voyages/alpes/trajetDefAlpes.jpg"
  },
  {
    lieu: "Grèce • Paros",
    titre: "Les chats de Paros",
    texte: "Séance d'observation intensive de absolument tous les chats de l'île par bébou.",
    img: "images/voyages/grece/chatParos.jpg"
  },
  {
    lieu: "Porto • 6 décembre 2025",
    titre: "Officiellement ensemble",
    texte: "Notre tout premier moment officiel sur le pont Dom-Luís de Porto, entre deux pastéis de nata.",
    img: "images/voyages/vuePorto.jpg"
  },
  {
    lieu: "Lille • 4 avril 2026",
    titre: "Le record au 5 km",
    texte: "Bebou qui explose son record en 24 min 50 pendant qu'elle m'insulte en même temps.",
    img: "images/voyages/medailleLille.jpg"
  },
  {
    lieu: "Saint-Brieuc • Mai 2026",
    titre: "Concours cuisine & panne d'autoroute",
    texte: "Un concours cuisine qui finit en baston générale et un retour en train suite à une jolie panne.",
    img: "images/voyages/laTeamSaint-Brieuc.jpg"
  },
  {
    lieu: "Toulouse • Avril 2026",
    titre: "Bronzage en toute circonstance",
    texte: "Bébou qui réussit à bronzer absolument partout, même au bar.",
    img: "images/voyages/bronzageToulouseAvril.jpg"
  },
  {
    lieu: "Deauville • Juin 2026",
    titre: "Triathlon & Fête de la Musique",
    texte: "Petit week-end sportif, puis une belle soirée arrosée pour fêter ça.",
    img: "images/voyages/grosseSoiréeDeauville.jpg"
  },
  {
    lieu: "Toulouse • 1 an",
    titre: "Nos 1 an en amoureux",
    texte: "Un week-end entier à fêter notre première année, visite d'un musée d'avions et repas gigantesques tous les jours.",
    img: "images/voyages/vueToulouse.jpg"
  }
];

const btnSouvenir = document.getElementById("btn-souvenir");
const btnAutre = document.getElementById("btn-autre-souvenir");
const modal = document.getElementById("modal-souvenir");
const closeModal = document.getElementById("close-modal");
let dernierIndex = -1;

function afficherSouvenirAleatoire() {
  if (!modal) return;
  let index;
  do {
    index = Math.floor(Math.random() * souvenirs.length);
  } while (index === dernierIndex && souvenirs.length > 1);
  dernierIndex = index;

  const s = souvenirs[index];
  document.getElementById("souvenir-lieu").textContent = s.lieu;
  document.getElementById("souvenir-titre").textContent = s.titre;
  document.getElementById("souvenir-texte").textContent = s.texte;
  document.getElementById("souvenir-img").src = s.img;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function fermerModale() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

if (btnSouvenir) btnSouvenir.addEventListener("click", afficherSouvenirAleatoire);
if (btnAutre) btnAutre.addEventListener("click", afficherSouvenirAleatoire);
if (closeModal) closeModal.addEventListener("click", fermerModale);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) fermerModale();
  });
}