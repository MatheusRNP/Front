const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

/* =====================================
   SOM FUTURISTA
===================================== */

const audioContext = new (
    window.AudioContext ||
    window.webkitAudioContext
)();

function playButtonSound() {

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = "sine";
    osc.frequency.value = 700;

    gain.gain.setValueAtTime(
        0.08,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.08
    );

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + 0.08);
}

function playResultSound() {

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = "triangle";

    osc.frequency.setValueAtTime(
        500,
        audioContext.currentTime
    );

    osc.frequency.exponentialRampToValueAtTime(
        1400,
        audioContext.currentTime + 0.2
    );

    gain.gain.setValueAtTime(
        0.12,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.25
    );

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + 0.25);
}

function playClearSound() {

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = "square";

    osc.frequency.setValueAtTime(
        400,
        audioContext.currentTime
    );

    osc.frequency.exponentialRampToValueAtTime(
        120,
        audioContext.currentTime + 0.12
    );

    gain.gain.setValueAtTime(
        0.08,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.12
    );

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + 0.12);
}

/* =====================================
   CALCULADORA
===================================== */

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        if (value === "=") {

            playResultSound();
            calculate();
            return;
        }

        if (value === "C") {

            playClearSound();

            expression = "";
            display.value = "0";
            return;
        }

        playButtonSound();

        if (
            display.value === "0" &&
            value !== "."
        ) {
            expression = value;
        } else {
            expression += value;
        }

        display.value = expression;
    });
});

function calculate() {

    try {

        if (!expression.trim()) return;

        const result = Function(
            `"use strict"; return (${expression})`
        )();

        if (!isFinite(result))
            throw new Error();

        expression = result.toString();

        display.value = expression;

    } catch {

        display.value = "Erro";

        expression = "";

        setTimeout(() => {
            display.value = "0";
        }, 1200);
    }
}

/* =====================================
   CANVAS FUTURISTA
===================================== */

const canvas =
    document.getElementById("bgCanvas");

const ctx =
    canvas.getContext("2d");

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);

const particles = [];

class Particle {

    constructor() {
        this.reset();
    }

    reset() {

        this.x =
            Math.random() * canvas.width;

        this.y =
            Math.random() * canvas.height;

        this.radius =
            Math.random() * 2 + 1;

        this.speedX =
            (Math.random() - 0.5) * 0.3;

        this.speedY =
            (Math.random() - 0.5) * 0.3;

        const colors = [
            "#00f7ff",
            "#8a2be2",
            "#00ffae"
        ];

        this.color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

        this.opacity =
            Math.random() * 0.8;
    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        if (
            this.x < -20 ||
            this.x > canvas.width + 20 ||
            this.y < -20 ||
            this.y > canvas.height + 20
        ) {
            this.reset();
        }
    }

    draw() {

        ctx.beginPath();

        ctx.globalAlpha =
            this.opacity;

        ctx.fillStyle =
            this.color;

        ctx.shadowBlur = 20;
        ctx.shadowColor =
            this.color;

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.globalAlpha = 1;
    }
}

for (let i = 0; i < 90; i++) {
    particles.push(
        new Particle()
    );
}

function connectParticles() {

    for (
        let a = 0;
        a < particles.length;
        a++
    ) {

        for (
            let b = a + 1;
            b < particles.length;
            b++
        ) {

            const dx =
                particles[a].x -
                particles[b].x;

            const dy =
                particles[a].y -
                particles[b].y;

            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );

            if (distance < 120) {

                ctx.beginPath();

                ctx.strokeStyle =
                    "rgba(0,247,255,.08)";

                ctx.lineWidth = 1;

                ctx.moveTo(
                    particles[a].x,
                    particles[a].y
                );

                ctx.lineTo(
                    particles[b].x,
                    particles[b].y
                );

                ctx.stroke();
            }
        }
    }
}

function animate() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    connectParticles();

    requestAnimationFrame(
        animate
    );
}

animate();