const rewardDrops = [
    { type: "heal", icon: "❤️" },
    { type: "power", icon: "⚡" },
    { type: "speed", icon: "👟" }
];

let activeDrops = 0;
const MAX_DROPS = 2;



// =====================
// SPAWN DROP
// =====================
function spawnRewardDrop() {
    if (activeDrops >= MAX_DROPS) return;
    activeDrops++;

    const drop = rewardDrops[Math.floor(Math.random() * rewardDrops.length)];
    const el = document.createElement("div");
    el.className = "reward-drop";
    el.innerText = drop.icon;
    el.dataset.type = drop.type;

    const arena = document.querySelector(".arena-container");
    const dropLayer = document.getElementById("dropLayer");
    const arenaRect = arena.getBoundingClientRect();

    const x = Math.random() * (arenaRect.width - 100) + 50;
    el.style.left = x + "px";
    el.style.top = "-60px";

    dropLayer.appendChild(el);

    enablePickup(el);

    // 🔥 PERBAIKAN: Jatuh ke posisi yang lebih tinggi (tidak terlalu bawah)
    const playerWrap = document.getElementById("playerWrap");
    let targetY = arenaRect.height - 220; // 🔥 Dinaikkan dari 180 ke 220
    
    if (playerWrap) {
        const pRect = playerWrap.getBoundingClientRect();
        targetY = pRect.bottom - arenaRect.top - 60; // 🔥 Disesuaikan dari -40 ke -60
    }

    dropFall(el, targetY);
}

// =====================
// DROP FALL
// =====================
function dropFall(el, targetY) {
    let y = -60;
    const speed = 3; // Sedikit lebih cepat agar terasa responsif

    const fall = setInterval(() => {
        y += speed;
        el.style.top = y + "px";

        // Jika sudah mencapai target atau melewati sedikit, berhenti jatuh
        if (y >= targetY) {
            el.style.top = targetY + "px";
            el.classList.add("landed");
            clearInterval(fall);
        }
        
        // Safety check: jika elemen sudah dihapus karena diambil saat jatuh
        if (!el.parentElement) clearInterval(fall);
    }, 16);
}



// =====================
// PICKUP CHECK
// =====================
function enablePickup(el) {
    let lastLogTime = 0; // Untuk throttle log
    
    const check = setInterval(() => {
        if (!el.parentElement) {
            clearInterval(check);
            return;
        }

        const dropRect = el.getBoundingClientRect();
        const dropX = dropRect.left + dropRect.width / 2;
        const dropY = dropRect.bottom;

        const targets = [
            { id: "playerWrap", who: "player" },
            { id: "enemyWrap", who: "enemy" }
        ];

        for (const t of targets) {
            const char = document.getElementById(t.id);
            if (!char) continue;

            const charRect = char.getBoundingClientRect();
            const charX = charRect.left + charRect.width / 2;
            const charY = charRect.bottom;

            const distanceX = Math.abs(dropX - charX);
            const distanceY = Math.abs(dropY - charY);

          // 🔥 DEBUG LOG (throttled - hanya log setiap 1000ms atau 1 detik)
const now = Date.now();
if (t.who === "player" && el.classList.contains("landed") && now - lastLogTime > 1000) {
    console.log(`📏 Drop(${dropX.toFixed(0)}, ${dropY.toFixed(0)}) | Player(${charX.toFixed(0)}, ${charY.toFixed(0)}) | distX: ${distanceX.toFixed(0)} distY: ${distanceY.toFixed(0)}`);
    lastLogTime = now;
}

            const PICK_RANGE_X = 90;
            const PICK_RANGE_Y = 150;

            if (distanceX < PICK_RANGE_X && distanceY < PICK_RANGE_Y) {
                console.log("✅ PICKUP TRIGGERED for " + t.who);
                pickup(el, t.who);
                clearInterval(check);
                break;
            }
        }
    }, 40);

 setTimeout(() => {
    if (el.parentElement) {
        console.log("⏱️ Reward expired (15s timeout)");
        el.remove();
        activeDrops--;
    }
    clearInterval(check);
}, 15000); // Bisa dinaikkan jadi 20000 (20 detik) kalau mau lebih lama
}
// =====================
// PICKUP EFFECT
// =====================
function pickup(el, who) {
    // ⛔ cegah pickup ganda
    if (el.dataset.picked) return;
    el.dataset.picked = "true";

    el.classList.add("picked-up");

    const type = el.dataset.type;

    if (who === "player") {
        applyReward(type);
    }

    setTimeout(() => {
        if (el.parentElement) {
            el.remove();
            activeDrops--;
        }
    }, 300);
}


// =====================
// APPLY REWARD
// =====================
function applyReward(type) {
    if (type === "heal") {
        playerHP = Math.min(playerHP + 20, playerMaxHP);
        document.getElementById("playerHP").style.width = playerHP + "%";
        console.log("❤️ HEAL +20");
    }

    if (type === "power") {
        playerDamage += 5;
        localStorage.setItem("playerDamage", playerDamage);
        console.log("⚡ DAMAGE +5:", playerDamage);

        const p = document.getElementById("playerWrap");
        p.style.filter = "drop-shadow(0 0 12px gold)";
        setTimeout(() => p.style.filter = "", 1200);
    }

    if (type === "speed") {
        moveSpeed += 2;
        console.log("👟 SPEED BOOST:", moveSpeed);

        const p = document.getElementById("playerWrap");
        p.style.filter = "drop-shadow(0 0 12px lime)";

        setTimeout(() => {
            moveSpeed -= 2;
            p.style.filter = "";
            console.log("👟 SPEED END:", moveSpeed);
        }, 6000);
    }
}
