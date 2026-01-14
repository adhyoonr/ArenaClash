class SpriteHandler {
    constructor(spriteId, character, wrapId) {
        this.el = document.getElementById(spriteId);
        this.wrap = document.getElementById(wrapId);
        this.char = character;
        this.data = characters[character];
        this.state = "idle";

        if (!this.el || !this.data) {
            console.error("Sprite init gagal:", spriteId, character);
            return;
        }

        // ukuran sprite
        this.el.style.width = (this.data.size || 180) + "px";

        // 🔥 WAJIB: SET GAMBAR AWAL
        this.el.src = `assets/characters/${this.char}_idle.png`;
        this.el.classList.add("combat-idle");

        // default arah (player)
        this.faceRight();
    }

    setIdle() {
        if (this.state === "idle") return;

        this.state = "idle";
        this.el.src = `assets/characters/${this.char}_idle.png`;
        this.el.classList.add("combat-idle");
    }

    setAttack() {
        if (this.state === "attack") return;

        this.state = "attack";
        this.el.classList.remove("combat-idle");
        this.el.src = `assets/characters/${this.char}_attack.png`;

        setTimeout(() => {
            this.setIdle();
        }, 350);
    }

    faceLeft() {
        if (!this.wrap) return;
        this.wrap.classList.remove("face-right");
        this.wrap.classList.add("face-left");
    }

    faceRight() {
        if (!this.wrap) return;
        this.wrap.classList.remove("face-left");
        this.wrap.classList.add("face-right");
    }
}
