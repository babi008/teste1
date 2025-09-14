// --- MOTOR SIMPLES COM ÍMÃ ---
const ima = document.querySelector(".ima");
const fio = document.querySelector(".fio");
const motorSimples = document.querySelector(".motor-simples");
const campo = document.querySelector(".campo");

let arrastando = false;

function moverIma(clientX, clientY) {
  const motorRect = motorSimples.getBoundingClientRect();
  let x = clientX - motorRect.left - ima.offsetWidth / 2;
  let y = clientY - motorRect.top - ima.offsetHeight / 2;

  // limitar dentro do motor
  x = Math.max(0, Math.min(x, motorRect.width - ima.offsetWidth));
  y = Math.max(0, Math.min(y, motorRect.height - ima.offsetHeight));

  ima.style.left = `${x}px`;
  ima.style.top = `${y}px`;

  // distância até o centro do fio
  const fioRect = fio.getBoundingClientRect();
  const distancia = Math.hypot(
    (motorRect.left + x + ima.offsetWidth / 2) - (fioRect.left + fioRect.width / 2),
    (motorRect.top + y + ima.offsetHeight / 2) - (fioRect.top + fioRect.height / 2)
  );

  if (distancia < 0.2 * motorRect.width) {
    fio.style.animationPlayState = "running";
    fio.classList.add("ativo");
    campo.classList.add("ativo");
  } else {
    fio.style.animationPlayState = "paused";
    fio.classList.remove("ativo");
    campo.classList.remove("ativo");
  }
}

// --- EVENTOS DESKTOP ---
ima.addEventListener("mousedown", () => arrastando = true);
document.addEventListener("mouseup", () => arrastando = false);

document.addEventListener("mousemove", (e) => {
  if (arrastando) moverIma(e.clientX, e.clientY);
});

// --- EVENTOS TOUCH (MOBILE) ---
ima.addEventListener("touchstart", (e) => {
  arrastando = true;
  e.preventDefault(); // impede scroll ao arrastar
});

document.addEventListener("touchend", () => arrastando = false);

document.addEventListener("touchmove", (e) => {
  if (!arrastando) return;
  const touch = e.touches[0];
  moverIma(touch.clientX, touch.clientY);
});


// --- SISTEMA DE IRRIGAÇÃO ---
const btn = document.getElementById('toggleBtn');
const fluxo = document.getElementById('fluxo');
const gotejo = document.getElementById('gotejo');
const motor = document.getElementById('motorEixo');
const helice = document.getElementById('helice');
let ligado = false;

btn.addEventListener('click', () => {
  ligado = !ligado;
  btn.textContent = ligado ? 'Desligar' : 'Ligar';

  fluxo.setAttribute('visibility', ligado ? 'visible' : 'hidden');
  gotejo.setAttribute('visibility', ligado ? 'visible' : 'hidden');

  if(ligado){
    helice.classList.add('girando');
  } else {
    helice.classList.remove('girando');
  }
});


