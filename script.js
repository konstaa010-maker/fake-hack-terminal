const terminal = document.getElementById("terminal");

const sound = new Audio("https://www.sound.jay.com/mechanical/keyboard-1.mp3");

const lines = [
    "Initializing system...",
    "Connecting to server...",
    "Accessing database...",
    "decrypting files...",
    "ACCESS GRANTED",
    "Welcome, user."
];

let lineIndex = 0;
let charIndex = 0;

function typeline() {
    if (lineIndex < lines.length) {
        if (charIndex < lines[lineIndex].length) {
            terminal.innerHTML += lines[lineIndex][charIndex];

            sound.currentTime = 0;
            sound.play();

            charIndex++;
            setTimeout(typeline, 40);
        } else {
            terminal.innerHTML += "<br>";
            lineIndex++;
            charIndex = 0;
            setTimeout(typeline, 500);
        }
    } 
        
}

typeline();

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff00";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}
    
setInterval(drawMatrix, 33);