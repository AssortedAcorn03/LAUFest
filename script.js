// --- FOTOS ---
const fotos = [
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.42.53 (1).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.42.53.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.48.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.49 (1).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.49 (2).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.49.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.50.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.51 (1).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.51 (2).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.51.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.52 (1).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.52 (2).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.52.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.53 (1).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.53 (2).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.53 (3).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.53 (4).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.53.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.54 (1).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.54 (2).jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-10-31 at 14.52.54.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-11-01 at 16.49.48.jpeg",
    "fotos/lauFOT/WhatsApp Image 2025-11-02 at 21.43.25.jpeg"
];

// --- INSERTAR FOTOS ---
const roller = document.getElementById("roller");

fotos.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.style.setProperty("--rot", (i % 5) - 2);
    roller.appendChild(img);
});

// --- EFECTOS DE TEATRO PARA CADA FOTO ---
const efectos = ["🌟", "🎭", "✨", "🎬", "🎇", "🎆"];
const teatro = document.getElementById("teatro-efecto");

let index = 0;

setInterval(() => {
    teatro.textContent = efectos[index % efectos.length];
    teatro.style.opacity = 1;

    setTimeout(() => {
        teatro.style.opacity = 0;
    }, 800);

    index++;
}, 1200);

// --- GLOBOS QUE SUBEN ---
function lanzarGlobos() {
    const cont = document.getElementById("globos-container");

    setInterval(() => {
        let globo = document.createElement("div");
        globo.className = "globo";
        globo.style.left = Math.random() * 90 + "%";
        globo.style.background = `hsl(${Math.random()*360}, 80%, 70%)`;
        globo.style.animationDuration = (5 + Math.random()*3) + "s";
        cont.appendChild(globo);

        setTimeout(() => globo.remove(), 8000);
    }, 600);
}

lanzarGlobos();

// --- SONIDO AUTOPLAY ---
document.addEventListener("click", () => {
    const audio = document.getElementById("musica");
    if (audio.paused) audio.play();
});
