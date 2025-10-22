const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

const scaleEl = document.getElementById("scale");
const strengthEl = document.getElementById("strength");
const countEl = document.getElementById("count");
const reseedBtn = document.getElementById("reseed");
const pauseBtn = document.getElementById("pause");

let particles = [];
let paused = false;
let t = 0;

function resetParticles() {
  const n = Number(countEl.value);
  particles = Array.from({ length: n }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    life: Math.random()
  }));
}

function field(x, y) {
  const s = Number(scaleEl.value);
  const k = Number(strengthEl.value);
  const nx = x / s;
  const ny = y / s;

  const angle =
    Math.sin(nx * 0.9 + t * 0.006) +
    Math.cos(ny * 0.8 - t * 0.005) +
    Math.sin((nx + ny) * 0.6);

  return {
    vx: Math.cos(angle * 2.2) * k,
    vy: Math.sin(angle * 2.2) * k
  };
}

function drawArrows(step = 46) {
  ctx.strokeStyle = "rgba(138, 175, 225, 0.22)";
  ctx.lineWidth = 1;

  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      const v = field(x, y);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + v.vx * 8, y + v.vy * 8);
      ctx.stroke();
    }
  }
}

function animate() {
  ctx.fillStyle = "rgba(7, 12, 22, 0.12)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawArrows();

  if (!paused) {
    particles.forEach((p) => {
      const v = field(p.x, p.y);
      p.x += v.vx;
      p.y += v.vy;
      p.life += 0.01;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const hue = 180 + (p.life * 120) % 160;
      ctx.fillStyle = `hsla(${hue}, 90%, 68%, 0.8)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    t += 1;
  }

  requestAnimationFrame(animate);
}

reseedBtn.addEventListener("click", resetParticles);
pauseBtn.addEventListener("click", () => {
  paused = !paused;
  pauseBtn.textContent = paused ? "Resume" : "Pause";
});
[scaleEl, strengthEl, countEl].forEach((el) => el.addEventListener("input", resetParticles));

ctx.fillStyle = "#070c16";
ctx.fillRect(0, 0, canvas.width, canvas.height);
resetParticles();
animate();
