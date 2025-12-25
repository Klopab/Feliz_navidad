const TOTAL_STEPS = 5;
let completedSteps = 1;

// DOM
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

const step1Btn = document.getElementById("btn-step-1");
const step2 = document.getElementById("step-2");
const step1 = document.getElementById("step-1");

const secretWord = document.getElementById("secret-word");
const hiddenMessage = document.getElementById("hidden-message");
const step2Btn = document.getElementById("btn-step-2");

// ===== FUNCIONES =====
function updateProgress() {
  const percentage = (completedSteps / TOTAL_STEPS) * 100;
  progressFill.style.width = `${percentage}%`;
  progressText.textContent = `${completedSteps} / ${TOTAL_STEPS}`;
}

function goToStep(stepToShow) {
  document.querySelectorAll(".step").forEach(step => {
    step.classList.remove("active");
  });
  stepToShow.classList.add("active");
}

// ===== EVENTOS =====

// Paso 1 → Paso 2
step1Btn.addEventListener("click", () => {
  completedSteps = 2;
  updateProgress();
  goToStep(step2);
});

// Palabra secreta
secretWord.addEventListener("click", () => {
  hiddenMessage.classList.add("show");
  step2Btn.classList.remove("hidden");

  if (completedSteps < 3) {
    completedSteps = 3;
    updateProgress();
  }
});

const step3 = document.getElementById("step-3");
const pressArea = document.getElementById("press-area");
const hiddenMessage3 = document.getElementById("hidden-message-3");
const step3Btn = document.getElementById("btn-step-3");

let pressTimer;
let isRevealed = false;

function startPress() {
  pressArea.classList.add("active");

  pressTimer = setTimeout(() => {
    if (isRevealed) return;

    hiddenMessage3.classList.add("show");
    step3Btn.classList.remove("hidden");

    if (completedSteps < 4) {
      completedSteps = 4;
      updateProgress();
    }

    isRevealed = true;
  }, 600);
}

function endPress() {
  clearTimeout(pressTimer);
  pressArea.classList.remove("active");
}

/* 👉 MÓVIL */
pressArea.addEventListener("touchstart", startPress);
pressArea.addEventListener("touchend", endPress);

/* 👉 PC / MOUSE */
pressArea.addEventListener("mousedown", startPress);
pressArea.addEventListener("mouseup", endPress);
pressArea.addEventListener("mouseleave", endPress);

/* Navegación */
step2Btn.addEventListener("click", () => {
  goToStep(step3);
});

// ===== PASO 4 – ORDENAR PALABRAS =====

const step4 = document.getElementById("step-4");
const words = Array.from(document.querySelectorAll(".word"));
const orderedMessage = document.getElementById("ordered-message");
const step4Btn = document.getElementById("btn-step-4");

// Orden correcto
const correctOrder = [
  "Recuerdas",
  "cuando",
  "nos",
  "conocimos",
  "desde",
  "ese dia",
  "y antes",
  "te",
  "he amado siempre."
];


let selectedWord = null;

words.forEach(word => {
  word.addEventListener("click", () => {
    if (!selectedWord) {
      selectedWord = word;
      word.classList.add("selected");
    } else {
      // Intercambiar posiciones
      const tempText = selectedWord.textContent;
      selectedWord.textContent = word.textContent;
      word.textContent = tempText;

      selectedWord.classList.remove("selected");
      selectedWord = null;

      checkOrder();
    }
  });
});

function checkOrder() {
  const currentOrder = Array.from(
    document.querySelectorAll("#word-container .word")
  ).map(w => w.textContent.trim());

  if (JSON.stringify(currentOrder) === JSON.stringify(correctOrder)) {
    orderedMessage.classList.remove("hidden");
    step4Btn.classList.remove("hidden");

    if (completedSteps < 5) {
      completedSteps = 5;
      updateProgress();
    }
  }
}


// Navegación paso 3 → 4
step3Btn.addEventListener("click", () => {
  goToStep(step4);
});

// Navegación paso 4 → 5
const step5 = document.getElementById("step-5");

step4Btn.addEventListener("click", () => {
  goToStep(step5);
});

// ===== PASO 5 – CÓDIGO FINAL =====

const checkCodeBtn = document.getElementById("check-code");
const finalCodeInput = document.getElementById("final-code");
const finalLetter = document.getElementById("final-letter");
const codeError = document.getElementById("code-error");

const FINAL_CODE = "09/05"; // ← cámbialo si quieres

checkCodeBtn.addEventListener("click", () => {
  if (finalCodeInput.value === FINAL_CODE) {
    finalLetter.classList.remove("hidden");
    codeError.classList.add("hidden");
  } else {
    codeError.classList.remove("hidden");
  }
});

console.log("💗 Corazones con JSON activos");

const heartsLayer = document.getElementById("floating-hearts");
const modal = document.getElementById("photo-modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.getElementById("close-modal");

let heartsData = [];

// 📥 Cargar JSON
fetch("data/hearts.json")
  .then(res => res.json())
  .then(data => {
    heartsData = data;
    startHearts();
  })
  .catch(err => {
    console.error("Error cargando hearts.json", err);
  });

function startHearts() {
  setInterval(createHeart, 1000);
}

function createHeart() {
  if (heartsData.length === 0) return;

  const data = heartsData[Math.floor(Math.random() * heartsData.length)];

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = data.emoji;

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (6 + Math.random() * 6) + "s";

  heart.addEventListener("click", () => {
    modalImg.src = data.image;
    modal.classList.remove("hidden");
  });

  heartsLayer.appendChild(heart);

  setTimeout(() => heart.remove(), 12000);
}

// Cerrar modal
closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});



// Inicializar
updateProgress();
