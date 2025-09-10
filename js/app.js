// Création de l'objet player
let player = {
  pseudo: "Celia",  // Nom du joueur
  xp: 0,            // Points d'expérience de départ
  gold: 100         // Monnaie de départ
};

// Affichage dans la console pour vérifier
//console.log(player);
const savedPlayer = localStorage.getItem("player");
if (savedPlayer) {
  player = JSON.parse(savedPlayer);
}

// Fonction pour mettre à jour l'affichage du joueur
function renderPlayer() {
  // Sélectionne la zone d'affichage
  const playerInfo = document.getElementById("player-info");
  // Insère les informations du joueur dans la page
  playerInfo.innerHTML = `
    <h2>Joueur : ${player.pseudo}</h2>
    <p>XP : ${player.xp}</p>
    <p>Or : ${player.gold}</p>
  `;
}
renderPlayer(); // affichage initial

// --- Fonction pour sauvegarder le joueur dans localStorage ---
function savePlayer() {
  localStorage.setItem("player", JSON.stringify(player));
  console.log("Sauvegarde automatique !");
}
// --- Sauvegarde automatique toutes les 10 secondes ---
setInterval(savePlayer, 10000);

// bouton de sauvegarde manuelle ---
const saveBtn = document.createElement("button");
saveBtn.textContent = "Sauvegarder maintenant";
saveBtn.style.margin = "10px";
document.body.insertBefore(saveBtn, document.getElementById("zombie-container"));
saveBtn.addEventListener("click", savePlayer);


// Création du tableau de zombies
const zombies = [
  { type: "coureur", image: "zombies/zombie-1.png", hp: 25},
  { type: "tank", image: "zombies/zombie-2.png", hp: 40},
  { type: "rampant", image: "zombies/zombie-3.png", hp: 15}
];

// Vérification dans la console
//console.log(zombies);

// Sélection d'un zombie aléatoire

let zombie = { ...zombies[Math.floor(Math.random() * zombies.length)] };


// Affichage du zombie choisi
const zombieContainer = document.getElementById("zombie-container");

// Fonction pour afficher et mettre à jour le zombie
function renderZombie() {
  const maxHp = 150; // HP max pour le calcul de la barre
  zombieContainer.innerHTML = `
    <h3>${zombie.type.toUpperCase()}</h3>
    <img id="zombie-img" src="${zombie.image}" alt="${zombie.type}" style="width:300px; cursor:pointer;">
    <div class="health-bar">
      <div class="health-fill" style="width:${(zombie.hp / maxHp) * 100}%"></div>
    </div>
    <p>HP : ${zombie.hp}</p>
  `;

  // Ajout de l'événement de clic sur le zombie
  const zombieImg = document.getElementById("zombie-img");
  zombieImg.addEventListener("click", () => {
    if (zombie.hp > 0) {
      zombie.hp -= 1; // Retire 1 HP

      // Si le zombie meurt
      if (zombie.hp === 0) {
        // Récompenses
        player.xp += 1;
        player.gold += Math.floor(Math.random() * 5) + 1; // 1 à 5 gold
        renderPlayer(); // Met à jour les infos du joueur

        // Nouveau zombie aléatoire
        // les '...' permettent de cloner l'objet
        zombie = { ...zombies[Math.floor(Math.random() * zombies.length)] };
      }
      renderZombie(); // Rafraîchit l'affichage
    }
  });
}

// Premier affichage du zombie
renderZombie();




