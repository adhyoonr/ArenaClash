class EnemyAI {
    constructor(sprite) {
        this.sprite = sprite;
        this.cooldown = false;
    }

    start(playerPos, enemyPos, hit) {
        setInterval(() => {
            const dist = Math.abs(enemyPos.x - playerPos.x);

            // HADAP
            if (enemyPos.x > playerPos.x) this.sprite.faceLeft();
            else this.sprite.faceRight();

            // GERAK TAKTIS
            if (dist > 180) {
                enemyPos.x += enemyPos.x > playerPos.x ? -1.2 : 1.2;
            } 
            else if (dist < 120) {
                enemyPos.x += enemyPos.x > playerPos.x ? 1 : -1;
            }

            // SERANG
            if (dist < 140 && !this.cooldown) {
                this.attack(hit);
            }

        }, 16);
    }

    attack(hit) {
        this.cooldown = true;
        this.sprite.setAttack();

        setTimeout(hit, 200);
        setTimeout(() => this.cooldown = false, 900);
    }
}
