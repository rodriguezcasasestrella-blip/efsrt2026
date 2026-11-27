const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let lives = 3;
let level = 1;
let invulnerable = 0;
let bonusTimer = 0;
let bonusText = "";
let bonusX = 0;
let bonusY = 0;
let gameOver = false;
const gravity = 0.6;

// Jugador
const player = {
    x: 100,
    y: 350,
    width: 30,
    height: 40,
    color: "#f38ba8",
    dx: 0,
    dy: 0,
    speed: 5,
    jumpPower: -12,
    grounded: false
};

// Campana de meta en lo más alto
const bell = {
    x: 308,
    y: 80,
    width: 34,
    height: 36
};

// Plataformas iniciales
const platforms = [
    { x: 0, y: 410, width: 800, baseWidth: 800, height: 40, color: "#a6e3a1", dynamic: false, phase: 0 },
    { x: 150, y: 315, width: 150, baseWidth: 150, height: 20, color: "#fab387", dynamic: true, phase: 0 },
    { x: 450, y: 225, width: 150, baseWidth: 150, height: 20, color: "#fab387", dynamic: true, phase: 2 },
    { x: 250, y: 135, width: 150, baseWidth: 150, height: 20, color: "#fab387", dynamic: true, phase: 4 }
];

let bombs = [];
let logos = [];

// Controles de teclado
const keys = {};
window.addEventListener("keydown", function (e) {
    keys[e.code] = true;
    if (gameOver && e.code === "Enter") {
        resetGame();
    }
});

window.addEventListener("keyup", function (e) {
    keys[e.code] = false;
});

// Crear bombas aleatorias
setInterval(() => {
    if (!gameOver) {
        const size = 20;
        const randomX = Math.random() * (canvas.width - size);
        bombs.push({
            x: randomX,
            y: -size,
            width: size,
            height: size,
            speed: 3 + Math.random() * 2 + (level - 1) * 0.8
        });
    }
}, 1200);

// Crear logo del instituto cada 6 segundos
setInterval(() => {
    if (!gameOver) {
        const size = 48;
        const randomX = Math.random() * (canvas.width - size);
        logos.push({
            x: randomX,
            y: -size,
            width: size,
            height: size,
            speed: 2.5
        });
    }
}, 6000);

// Reubicar plataformas naranjas para nuevos niveles
function randomizePlatforms() {
    const tierHeights = [315, 225, 135];

    for (let i = 1; i <= 3; i++) {
        const plat = platforms[i];
        const minX = 60;
        const maxX = canvas.width - plat.baseWidth - 60;
        plat.x = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
        plat.y = tierHeights[i - 1] + (Math.floor(Math.random() * 21) - 10);
    }

    // Colocar la campana centrada sobre la plataforma superior (índice 3)
    const topPlat = platforms[3];
    bell.x = topPlat.x + (topPlat.width / 2) - (bell.width / 2);
    bell.y = topPlat.y - bell.height - 18;
}

// Dibujar campana dorada
function drawBell(x, y, width, height) {
    const cx = x + width / 2;
    ctx.save();

    // Badajo inferior
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.arc(cx, y + height - 4, 5, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo de la campana
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 10, y + 8);
    ctx.quadraticCurveTo(cx, y - 2, cx + 10, y + 8);
    ctx.lineTo(x + width - 2, y + height - 8);
    ctx.lineTo(x + 2, y + height - 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Argolla superior
    ctx.beginPath();
    ctx.arc(cx, y + 3, 3, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
}

// Dibujar logo IESTP
function drawInstituteLogo(x, y, size) {
    const cx = x + size / 2;
    const cy = y + size / 2;
    const rOuter = size * 0.44;
    const rRed = size * 0.31;
    const rCream = size * 0.25;

    ctx.save();

    const teeth = 12;
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#901116";
    ctx.lineWidth = 1.5;

    for (let i = 0; i < teeth; i++) {
        const angle = (i * Math.PI * 2) / teeth;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.fillRect(-3, -rOuter - 3, 6, 6);
        ctx.strokeRect(-3, -rOuter - 3, 6, 6);
        ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#C81D25";
    ctx.beginPath();
    ctx.arc(cx, cy, rRed, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#faf9e1";
    ctx.strokeStyle = "#403F9C";
    ctx.beginPath();
    ctx.arc(cx, cy, rCream, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#424040";
    ctx.font = "bold 9px Arial";
    ctx.textAlign = "center";
    ctx.fillText("IESTP", cx, y + size - 3);

    ctx.restore();
}

// Avanzar al siguiente nivel
function nextLevel() {
    level++;
    score += 100;
    player.x = 100;
    player.y = 350;
    player.dx = 0;
    player.dy = 0;
    bombs = [];
    invulnerable = 60;

    randomizePlatforms();

    bonusText = "¡NIVEL " + level + "!";
    bonusTimer = 80;
    bonusX = canvas.width / 2 - 45;
    bonusY = 120;
}

// Reiniciar partida completa
function resetGame() {
    player.x = 100;
    player.y = 350;
    player.dx = 0;
    player.dy = 0;
    bombs = [];
    logos = [];
    score = 0;
    lives = 3;
    level = 1;
    invulnerable = 0;
    bonusTimer = 0;
    gameOver = false;

    // Restaurar posiciones y anchos originales del Nivel 1
    platforms[1].x = 150; platforms[1].y = 315; platforms[1].width = 150;
    platforms[2].x = 450; platforms[2].y = 225; platforms[2].width = 150;
    platforms[3].x = 250; platforms[3].y = 135; platforms[3].width = 150;

    bell.x = 308;
    bell.y = 80;

    update();
}

// Actualizar lógica
function update() {
    if (gameOver) {
        drawGameOver();
        return;
    }

    if (invulnerable > 0) invulnerable--;
    if (bonusTimer > 0) {
        bonusTimer--;
        bonusY -= 0.6;
    }

    // Ancho dinámico de plataformas naranjas a partir del Nivel 2
    if (level >= 2) {
        const time = Date.now() * 0.003;
        platforms.forEach(plat => {
            if (plat.dynamic) {
                const centerX = plat.x + plat.width / 2;
                plat.width = plat.baseWidth + Math.sin(time + plat.phase) * 55;
                plat.x = centerX - plat.width / 2;
            }
        });
    }

    // Movimiento horizontal
    if (keys["ArrowRight"]) player.dx = player.speed;
    else if (keys["ArrowLeft"]) player.dx = -player.speed;
    else player.dx = 0;

    // Salto
    if ((keys["ArrowUp"] || keys["Space"]) && player.grounded) {
        player.dy = player.jumpPower;
        player.grounded = false;
    }

    // Gravedad y posición
    player.dy += gravity;
    player.x += player.dx;
    player.y += player.dy;

    // Límites de pantalla
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;

    // Colisión con plataformas
    player.grounded = false;
    platforms.forEach(plat => {
        if (
            player.x < plat.x + plat.width &&
            player.x + player.width > plat.x &&
            player.y + player.height > plat.y &&
            player.y + player.height < plat.y + plat.height + player.dy &&
            player.dy >= 0
        ) {
            player.grounded = true;
            player.dy = 0;
            player.y = plat.y - player.height;
        }
    });

    // Detectar si el jugador atrapa la campana superior
    if (
        player.x < bell.x + bell.width &&
        player.x + player.width > bell.x &&
        player.y < bell.y + bell.height &&
        player.y + player.height > bell.y
    ) {
        nextLevel();
    }

    // Actualizar bombas
    for (let i = bombs.length - 1; i >= 0; i--) {
        let b = bombs[i];
        b.y += b.speed;

        if (
            invulnerable === 0 &&
            player.x < b.x + b.width &&
            player.x + player.width > b.x &&
            player.y < b.y + b.height &&
            player.y + player.height > b.y
        ) {
            bombs.splice(i, 1);
            lives--;
            invulnerable = 60;
            if (lives <= 0) {
                gameOver = true;
            }
            continue;
        }

        if (b.y > canvas.height) {
            bombs.splice(i, 1);
            score += 10;
        }
    }

    // Actualizar logos (+3 vidas)
    for (let i = logos.length - 1; i >= 0; i--) {
        let l = logos[i];
        l.y += l.speed;

        if (
            player.x < l.x + l.width &&
            player.x + player.width > l.x &&
            player.y < l.y + l.height &&
            player.y + player.height > l.y
        ) {
            lives += 3;
            bonusText = "+3 VIDAS";
            bonusTimer = 60;
            bonusX = player.x;
            bonusY = player.y - 10;
            logos.splice(i, 1);
            continue;
        }

        if (l.y > canvas.height) {
            logos.splice(i, 1);
        }
    }

    draw();
    requestAnimationFrame(update);
}

const cuyImg = new Image();
cuyImg.src = "img/cuy.png";

let frameX = 0;
let gameFrame = 0;
const staggerFrames = 8;

// Dibujar elementos en pantalla
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar plataformas
    platforms.forEach(plat => {
        ctx.fillStyle = plat.color;
        ctx.fillRect(plat.x, plat.y, plat.width, plat.height);
    });

    // Dibujar campana en lo más alto
    drawBell(bell.x, bell.y, bell.width, bell.height);

    // Dibujar jugador (El código recorta y anima 1 solo cuy)
    if (invulnerable % 10 < 5) {
        if (cuyImg.complete && cuyImg.naturalWidth > 0) {
            const spriteWidth = cuyImg.width / 4;
            const spriteHeight = cuyImg.height / 2;

            gameFrame++;
            if (gameFrame % staggerFrames === 0) {
                frameX = (frameX + 1) % 4;
            }

            ctx.drawImage(
                cuyImg,
                frameX * spriteWidth,
                0,
                spriteWidth,
                spriteHeight,
                player.x,
                player.y,
                player.width,
                player.height
            );
        } else {
            ctx.fillStyle = player.color;
            ctx.fillRect(player.x, player.y, player.width, player.height);
        }
    }



    // Dibujar bombas
    bombs.forEach(b => {
        ctx.fillStyle = "#11111b";
        ctx.beginPath();
        ctx.arc(b.x + b.width / 2, b.y + b.height / 2, b.width / 2, 0, Math.PI * 2);
        ctx.fill();
    });

    // Dibujar logos del instituto
    logos.forEach(l => {
        drawInstituteLogo(l.x, l.y, l.width);
    });

    // Dibujar avisos flotantes
    if (bonusTimer > 0) {
        ctx.fillStyle = "#C81D25";
        ctx.font = "bold 20px Arial";
        ctx.fillText(bonusText, bonusX, bonusY);
    }

    // Dibujar marcador superior
    ctx.fillStyle = "#11111b";
    ctx.font = "bold 20px Arial";
    ctx.fillText("Puntos: " + score, 20, 35);
    ctx.fillText("Vidas: " + lives, 20, 65);
    ctx.fillText("Nivel: " + level, 690, 35);
}

// Pantalla de fin de juego
function drawGameOver() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("¡JUEGO TERMINADO!", canvas.width / 2, canvas.height / 2 - 20);

    ctx.font = "20px Arial";
    ctx.fillText("Nivel alcanzado: " + level + "  |  Puntaje final: " + score, canvas.width / 2, canvas.height / 2 + 20);
    ctx.fillText("Presiona ENTER para volver a jugar", canvas.width / 2, canvas.height / 2 + 60);
    ctx.textAlign = "left";
}
// Iniciar el juego
update();
