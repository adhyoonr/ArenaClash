let selectedChar = null;

// Tampilkan statistik saat karakter dipilih
function selectCharacter(char) {
    if (!characters[char].unlocked) {
        alert("Karakter ini masih terkunci!");
        return;
    }

    selectedChar = char;

    document.getElementById("stat-name").innerText = characters[char].name;
    document.getElementById("stat-str").innerText = characters[char].str;
    document.getElementById("stat-spd").innerText = characters[char].spd;
    document.getElementById("stat-def").innerText = characters[char].def;
    document.getElementById("stat-sty").innerText = characters[char].sty;

    document.getElementById("selectBtn").disabled = false;
}

// Saat tekan SELECT
function confirmSelect() {
    if (!selectedChar) return;

    localStorage.setItem("selectedCharacter", selectedChar);

    window.location.href = "arena.html";
}

// Cek apakah Sable sudah unlock (dari save)
if (localStorage.getItem("sableUnlocked") === "true") {

    characters.sable.unlocked = true;

    const sableCard = document.getElementById("sable-card");
    if (sableCard) {
        sableCard.classList.remove("locked");
        sableCard.style.pointerEvents = "auto";

        const overlay = sableCard.querySelector(".lock-overlay");
        if (overlay) overlay.style.display = "none";
    }
}

