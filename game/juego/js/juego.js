const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
// Listas de opciones para las balas (HTML) y los enemigos (perros/mascotas)
const etiquetasHTML = ["<div>", "<h1>", "<p>", "<a>", "<img>", "<span>", "<ul>", "<br>"];
const mascotas = ["🐶", "🐩", "🐕", "🦮", "🐕‍🦺", "🐾", "🦴", "🐱"];

function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Paisaje con cielo rosa pastel, nubes y Snoopy
    dibujarFondoSnoopy();

    // 2. Balas (Ahora disparan etiquetas de código HTML)
    ctx.font = "bold 14px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let bala of balas) {
        // Asignar una etiqueta fija a cada bala para que no cambie en cada fotograma
        if (!bala.texto) {
            bala.texto = etiquetasHTML[Math.floor(Math.random() * etiquetasHTML.length)];
        }

        // Fondo tipo cápsula para que el código se lea bien
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#fb6f92";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bala.x - 24, bala.y - 12, 48, 24, 6);
        ctx.fill();
        ctx.stroke();

        // Texto de la etiqueta HTML
        ctx.fillStyle = "#d90429";
        ctx.fillText(bala.texto, bala.x, bala.y);
    }

    // 3. Objetivos que caen (Ahora son perros y mascotas con su número de resistencia)
    for (let b of bolitas) {
        // Asignar un perro/mascota fijo al crear cada objetivo
        if (!b.mascota) {
            b.mascota = mascotas[Math.floor(Math.random() * mascotas.length)];
        }

        // Dibujar el emoji del perro ajustado al tamaño de la bola
        ctx.font = `${b.radio * 1.8}px Segoe UI Emoji, Apple Color Emoji, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.mascota, b.x, b.y);

        // Dibujar una pequeña etiqueta blanca con el número de resistencia debajo del perro
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#4a3b42";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y + b.radio * 0.6, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#4a3b42";
        ctx.font = "bold 13px Segoe UI";
        ctx.fillText(b.resistencia, b.x, b.y + b.radio * 0.6);
    }

    // 4. Cañón (blanco y rosa pastel)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#fb6f92";
    ctx.lineWidth = 3;
    ctx.fillRect(canon.x - 10, canon.y - 25, 20, 30);
    ctx.strokeRect(canon.x - 10, canon.y - 25, 20, 30);

    ctx.beginPath();
    ctx.arc(canon.x, canon.y + 10, 22, Math.PI, 0);
    ctx.fillStyle = "#ff8fab";
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#4a3b42";
    ctx.beginPath();
    ctx.arc(canon.x - 16, canon.y + 14, 8, 0, Math.PI * 2);
    ctx.arc(canon.x + 16, canon.y + 14, 8, 0, Math.PI * 2);
    ctx.fill();
}

const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const finalScoreEl = document.getElementById("final-score");
const startOverlay = document.getElementById("start-overlay");
const gameoverOverlay = document.getElementById("gameover-overlay");

let juegoActivo = false;
let puntuacion = 0;
let vidas = 15;
let nivel = 1;
let tiempoAvisoNivel = 0;
const levelEl = document.getElementById("level");

let presionandoClic = false;
let ultimoDisparo = 0;
let ultimaBolita = 0;
let animationId = null;

const canon = {
    x: canvas.width / 2,
    y: canvas.height - 50,
    ancho: 44,
    alto: 40,
    cadencia: 140
};

let balas = [];
let bolitas = [];

const coloresBolitas = ["#ff8fab", "#ffc2d1", "#cdb4db", "#bde0fe", "#ffcfd2"];

function actualizarPosicionCanon(clientX) {
    const rect = canvas.getBoundingClientRect();
    let nuevaX = clientX - rect.left;

    const margen = canon.ancho / 2;
    if (nuevaX < margen) nuevaX = margen;
    if (nuevaX > canvas.width - margen) nuevaX = canvas.width - margen;

    canon.x = nuevaX;
}

canvas.addEventListener("mousemove", function (e) {
    actualizarPosicionCanon(e.clientX);
});

canvas.addEventListener("mousedown", function (e) {
    if (e.button === 0) {
        presionandoClic = true;
        actualizarPosicionCanon(e.clientX);
    }
});

window.addEventListener("mouseup", function () {
    presionandoClic = false;
});

function iniciarJuego() {
    puntuacion = 0;
    vidas = 15;
    nivel = 1;
    tiempoAvisoNivel = performance.now() + 200;
    if (levelEl) levelEl.textContent = nivel;

    balas = [];
    bolitas = [];
    presionandoClic = false;
    juegoActivo = true;

    scoreEl.textContent = puntuacion;
    livesEl.textContent = vidas;

    startOverlay.classList.add("hidden");
    gameoverOverlay.classList.add("hidden");

    if (animationId) cancelAnimationFrame(animationId);
    ultimoDisparo = performance.now();
    ultimaBolita = performance.now();
    bucleJuego(performance.now());
}
function subirNivel(tiempoActual) {
    nivel++;
    if (levelEl) levelEl.textContent = nivel;
    bolitas = [];
    balas = [];
    tiempoAvisoNivel = tiempoActual + 2500;
}


function crearBala() {
    balas.push({
        x: canon.x,
        y: canon.y - 25,
        radio: 6,
        velocidad: 10
    });
}

function crearBolita() {
    const resistencia = Math.floor(Math.random() * 3) + 1;
    const radio = 18 + resistencia * 5;
    const x = Math.random() * (canvas.width - radio * 2) + radio;
    const velocidad = 1.0 + Math.random() * 1.4 + (puntuacion * 0.015);
    const color = coloresBolitas[Math.floor(Math.random() * coloresBolitas.length)];

    bolitas.push({
        x: x,
        y: -radio,
        radio: radio,
        velocidad: velocidad,
        resistencia: resistencia,
        color: color
    });
}

function actualizar(tiempoActual) {
    if (presionandoClic && tiempoActual - ultimoDisparo > canon.cadencia) {
        crearBala();
        ultimoDisparo = tiempoActual;
    }

    const intervaloAparicion = Math.max(450, 1100 - puntuacion * 8);
    if (tiempoActual - ultimaBolita > intervaloAparicion) {
        crearBolita();
        ultimaBolita = tiempoActual;
    }

    for (let i = balas.length - 1; i >= 0; i--) {
        balas[i].y -= balas[i].velocidad;
        if (balas[i].y + balas[i].radio < 0) {
            balas.splice(i, 1);
        }
    }

    for (let i = bolitas.length - 1; i >= 0; i--) {
        const b = bolitas[i];
        b.y += b.velocidad;

        for (let j = balas.length - 1; j >= 0; j--) {
            const bala = balas[j];
            const dx = b.x - bala.x;
            const dy = b.y - bala.y;
            const distancia = Math.sqrt(dx * dx + dy * dy);

            if (distancia < b.radio + bala.radio) {
                balas.splice(j, 1);
                b.resistencia--;
                b.radio = Math.max(16, b.radio - 4);

                if (b.resistencia <= 0) {
                    bolitas.splice(i, 1);
                    puntuacion += 10;
                    scoreEl.textContent = puntuacion;
                }
                break;
            }
        }

        if (bolitas[i] && b.y - b.radio > canvas.height) {
            bolitas.splice(i, 1);
            vidas--;
            livesEl.textContent = vidas;

            if (vidas <= 0) {
                terminarJuego();
                return;
            }
        }
    }
}

// --- DIBUJO DEL PAISAJE CON NUBES Y SNOOPY ---
function dibujarFondoSnoopy() {
    ctx.save();

    // 1. Sol suave en el cielo
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    ctx.arc(390, 95, 38, 0, Math.PI * 2);
    ctx.fill();

    // 2. Nubes blancas esponjosas
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    dibujarNube(85, 110, 0.95);
    dibujarNube(340, 175, 1.1);
    dibujarNube(120, 280, 0.75);

    // 3. Colinas del paisaje (tonos verde pastel suave para combinar con el rosa)
    ctx.fillStyle = "#cdeac0";
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 130);
    ctx.quadraticCurveTo(140, canvas.height - 210, 310, canvas.height - 140);
    ctx.quadraticCurveTo(410, canvas.height - 100, canvas.width, canvas.height - 150);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#b5e48c";
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 85);
    ctx.quadraticCurveTo(240, canvas.height - 155, canvas.width, canvas.height - 80);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    // 4. Casita y Snoopy sobre la colina
    const sx = canvas.width / 2;
    const sy = canvas.height - 155;

    // Casita rosa pastel
    ctx.fillStyle = "#ff8fab";
    ctx.strokeStyle = "#fb6f92";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx - 55, sy + 20);
    ctx.lineTo(sx, sy - 28);
    ctx.lineTo(sx + 55, sy + 20);
    ctx.lineTo(sx + 42, sy + 85);
    ctx.lineTo(sx - 42, sy + 85);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cabeza de Snoopy acostado en el techo
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#4a3b42";
    ctx.lineWidth = 2;

    // Hocico
    ctx.beginPath();
    ctx.ellipse(sx - 20, sy - 35, 20, 12, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cráneo
    ctx.beginPath();
    ctx.arc(sx + 4, sy - 32, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nariz
    ctx.fillStyle = "#4a3b42";
    ctx.beginPath();
    ctx.arc(sx - 38, sy - 39, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Oreja caída
    ctx.beginPath();
    ctx.ellipse(sx + 11, sy - 23, 7, 13, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Ojo cerrado
    ctx.beginPath();
    ctx.arc(sx - 11, sy - 36, 3.5, 0.2, Math.PI - 0.2);
    ctx.stroke();

    ctx.restore();
}

function dibujarNube(x, y, escala) {
    ctx.beginPath();
    ctx.arc(x, y, 22 * escala, 0, Math.PI * 2);
    ctx.arc(x + 20 * escala, y - 8 * escala, 26 * escala, 0, Math.PI * 2);
    ctx.arc(x + 44 * escala, y, 22 * escala, 0, Math.PI * 2);
    ctx.fill();
}

// --- FUNCIÓN PRINCIPAL DE DIBUJO (FALTABA EN TU CÓDIGO) ---
function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Paisaje con cielo rosa pastel, nubes y Snoopy
    dibujarFondoSnoopy();

    // 2. Balas
    ctx.fillStyle = "#fb6f92";
    for (let bala of balas) {
        ctx.beginPath();
        ctx.arc(bala.x, bala.y, bala.radio, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // 3. Bolitas que caen
    for (let b of bolitas) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radio, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        ctx.fillStyle = "#4a3b42";
        ctx.font = "bold 16px Segoe UI";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.resistencia, b.x, b.y);
    }

    // 4. Cañón (blanco y rosa pastel)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#fb6f92";
    ctx.lineWidth = 3;
    ctx.fillRect(canon.x - 10, canon.y - 25, 20, 30);
    ctx.strokeRect(canon.x - 10, canon.y - 25, 20, 30);

    ctx.beginPath();
    ctx.arc(canon.x, canon.y + 10, 22, Math.PI, 0);
    ctx.fillStyle = "#ff8fab";
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#4a3b42";
    ctx.beginPath();
    ctx.arc(canon.x - 16, canon.y + 14, 8, 0, Math.PI * 2);
    ctx.arc(canon.x + 16, canon.y + 14, 8, 0, Math.PI * 2);
    ctx.fill();
}

function bucleJuego(tiempoActual) {
    if (!juegoActivo) return;
    actualizar(tiempoActual);
    dibujar();
    animationId = requestAnimationFrame(bucleJuego);
}

function terminarJuego() {
    juegoActivo = false;
    finalScoreEl.textContent = puntuacion;
    gameoverOverlay.classList.remove("hidden");
}
