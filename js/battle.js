let playerChar = localStorage.getItem("selectedCharacter");
if (!playerChar) location.href = "select.html";

let round = Number(localStorage.getItem("round")) || 1;

let playerHP = 100;
let enemyHP = 100;

let playerPos = { x: 150 };
let enemyPos = { x: 850 };

let moveL = false;
let moveR = false;

let moveSpeed = 3;
const GROUND_HEIGHT = 160;

// =====================
// PLAYER STATS (PERSIST)
// =====================
let playerDamage = Number(localStorage.getItem("playerDamage")) || 10;
let playerMaxHP  = Number(localStorage.getItem("playerMaxHP")) || 100;

// =====================
// DROP ITEM - SUDAH DIHANDLE DI reward.js
// =====================
let powerActive = false;
let speedActive = false;

const pWrap = document.getElementById("playerWrap");
const eWrap = document.getElementById("enemyWrap");

// =====================
// ARENA DATA
// =====================
const arenas = [
  { name: "Dark Forest", file: "dark_forest.png" },
  { name: "The Scorched Savannah", file: "scorched_savannah.png" },
  { name: "Zenith Temple Run", file: "zenith_temple.png" },
  { name: "The Candi Inggil", file: "candi_inggil.png" },
  { name: "Lawu Misty Keraton", file: "lawu_misty_keraton.png" },
];

window.onload = () => {

  // =====================
  // BACKGROUND INIT
  // =====================
  let currentArena = localStorage.getItem("currentArena");
  if (!currentArena) {
    currentArena = arenas[0].file;
    localStorage.setItem("currentArena", currentArena);
  }

  document.querySelector(".arena-container").style.backgroundImage =
    `url('assets/bg/${currentArena}')`;

  // =====================
  // RESET POSISI & HP
  // =====================
  playerPos.x = 150;
  enemyPos.x = 850;

  playerHP = playerMaxHP;
  enemyHP = 100;

  document.getElementById("playerHP").style.width = "100%";
  document.getElementById("enemyHP").style.width = "100%";

  // =====================
  // DROP TIMER - SEKARANG MENGGUNAKAN reward.js
  // =====================
setInterval(spawnRewardDrop, 10000 + Math.random() * 5000);

  const player = new SpriteHandler("playerSprite", playerChar, "playerWrap");

  const enemies = ["kebo", "kitty", "alap", "pitik"];
  let enemyChar = localStorage.getItem("currentEnemy");
  if (!enemyChar) {
    enemyChar = enemies[Math.floor(Math.random() * enemies.length)];
    localStorage.setItem("currentEnemy", enemyChar);
  }

  const enemy = new SpriteHandler("enemySprite", enemyChar, "enemyWrap");

  document.getElementById("pName").innerText = characters[playerChar].name;
  document.getElementById("eName").innerText = characters[enemyChar].name;

  const ai = new EnemyAI(enemy);
  ai.start(playerPos, enemyPos, enemyHit);

  // =====================
  // GAME LOOP
  // =====================
  setInterval(() => {
    if (moveL) playerPos.x -= moveSpeed;
    if (moveR) playerPos.x += moveSpeed;

    pWrap.style.left = playerPos.x + "px";
    eWrap.style.left = enemyPos.x + "px";

    if (playerPos.x < enemyPos.x) {
      player.faceRight();
      enemy.faceLeft();
    } else {
      player.faceLeft();
      enemy.faceRight();
    }
  }, 16);

  // =====================
  // INPUT
  // =====================
  document.addEventListener("keydown", e => {
    if (e.repeat) return;
    if (e.key === "a" || e.key === "ArrowLeft") moveL = true;
    if (e.key === "d" || e.key === "ArrowRight") moveR = true;
    if (e.key === "j" || e.key === " ") attack();
  });

  document.addEventListener("keyup", e => {
    if (e.key === "a" || e.key === "ArrowLeft") moveL = false;
    if (e.key === "d" || e.key === "ArrowRight") moveR = false;
  });

  function attack() {
    player.setAttack();
    if (Math.abs(playerPos.x - enemyPos.x) < 150) {
      enemyHP -= playerDamage;
      if (enemyHP < 0) enemyHP = 0;
      document.getElementById("enemyHP").style.width = enemyHP + "%";
      if (enemyHP <= 0) battleWin();
    }
  }

  function enemyHit() {
    if (Math.abs(playerPos.x - enemyPos.x) < 150) {
      playerHP -= 10;
      if (playerHP < 0) playerHP = 0;
      document.getElementById("playerHP").style.width = playerHP + "%";
      if (playerHP <= 0) battleLose();
    }
  }

  // =====================
  // DROP FUNCTIONS - DIHAPUS, SUDAH ADA DI reward.js
  // =====================
  // function spawnRewardDrop() {...} ❌ DIHAPUS
  // function isCollide() {...} ❌ DIHAPUS
  // function applyReward() {...} ❌ DIHAPUS

  function battleWin() {
    round++;
    localStorage.setItem("round", round);
    localStorage.removeItem("currentEnemy");

    playerDamage += 2;
    playerMaxHP += 10;

    localStorage.setItem("playerDamage", playerDamage);
    localStorage.setItem("playerMaxHP", playerMaxHP);

    const available = arenas.map(a => a.file)
      .filter(a => a !== localStorage.getItem("currentArena"));

    localStorage.setItem(
      "currentArena",
      available[Math.floor(Math.random() * available.length)]
    );

    alert("MENANG! POWER MENINGKAT!");
    location.reload();
  }

  function battleLose() {
    localStorage.clear();
    alert("KALAH!");
    location.href = "select.html";
  }
};