"use strict";
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const LARGEUR = canvas.width;
const HAUTEUR = canvas.height;

// ---------- État du jeu
const raquette = { x: 340, y: 420, largeur: 120, hauteur: 14, vitesse: 450 };
const balle = { x: 400, y: 300, rayon: 8, vx: 200, vy: -250 };
let briques = [];
let score = 0;
let etat = "jeu"; // "jeu", "perdu" ou "gagne"
let titres = [];

function dessiner() {
  ctx.fillStyle = "#18181B";
  ctx.fillRect(0, 0, LARGEUR, HAUTEUR);
  ctx.fillStyle = "#F97316";
  ctx.fillRect(raquette.x, raquette.y, raquette.largeur, raquette.hauteur);
  ctx.beginPath();
  ctx.arc(balle.x, balle.y, balle.rayon, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
}

function mettreAJour(dt) {
  balle.x += balle.vx * dt;
  balle.y += balle.vy * dt;

  if (balle.x - balle.rayon < 0) {
    balle.x = balle.rayon;
    balle.vx = Math.abs(balle.vx);
  }
  if (balle.x + balle.rayon > LARGEUR) {
    balle.x = LARGEUR - balle.rayon;
    balle.vx = -Math.abs(balle.vx);
  }
  if (balle.y - balle.rayon < 0) {
    balle.y = balle.rayon;
    balle.vy = Math.abs(balle.vy);
  }

  // Pas de mur en bas : la balle est perdue
  if (balle.y - balle.rayon > HAUTEUR) etat = "perdu";
}

// Murs gauche, droite et haut
if (balle.x - balle.rayon < 0) {
  balle.x = balle.rayon;
  balle.vx = Math.abs(balle.vx);
}
if (balle.x + balle.rayon > LARGEUR) {
  balle.x = LARGEUR - balle.rayon;
  balle.vx = -Math.abs(balle.vx);
}
if (balle.y - balle.rayon < 0) {
  balle.y = balle.rayon;
  balle.vy = Math.abs(balle.vy);
}

// Pas de mur en bas : la balle est perdue
if (balle.y - balle.rayon > HAUTEUR) etat = "perdu";

let avant = performance.now();
function boucle(maintenant) {
  const dt = Math.min((maintenant - avant) / 1000, 0.05);
  avant = maintenant;
  if (etat === "jeu") mettreAJour(dt);

  dessiner();

  // ---------- Clavier : on retient les touches enfoncées
  const touches = {};
  document.addEventListener("keydown", (e) => {
    touches[e.key] = true;
  });
  document.addEventListener("keyup", (e) => {
    touches[e.key] = false;
  });

  requestAnimationFrame(boucle);
}

requestAnimationFrame(boucle);
