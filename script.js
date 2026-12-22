const opening = document.getElementById("opening");
const surprise = document.getElementById("surprise");

const openBtn = document.getElementById("openBtn");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const slider = document.getElementById("slider");

// MEMBUKA KEJUTAN

openBtn.addEventListener("click", function () {
  opening.hidden = true;
  surprise.hidden = false;

  window.scrollTo(0, 0);

  // PUTAR MUSIK

  music.volume = 0.7;

  music
    .play()
    .then(function () {
      musicBtn.textContent = "♫";
    })
    .catch(function () {
      musicBtn.textContent = "▶";
    });

  // MULAI ANIMASI BUNGA

  startFlowers();
});

// TOMBOL MUSIK

musicBtn.addEventListener("click", function () {
  if (music.paused) {
    music
      .play()
      .then(function () {
        musicBtn.textContent = "♫";
      })
      .catch(function () {
        musicBtn.textContent = "▶";
      });
  } else {
    music.pause();
    musicBtn.textContent = "▶";
  }
});

// GESER FOTO

function slidePhoto(direction) {
  const card = slider.querySelector(".photo-card");

  const distance = card.offsetWidth + 16;

  slider.scrollBy({
    left: direction * distance,
    behavior: "smooth",
  });
}

document.getElementById("prev").addEventListener("click", function () {
  slidePhoto(-1);
});

document.getElementById("next").addEventListener("click", function () {
  slidePhoto(1);
});

// ANIMASI BUNGA BERJATUHAN

function startFlowers() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const flowers = ["🌸", "🌷", "🌺", "🌹"];

  let count = 0;

  const timer = setInterval(function () {
    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 95 + "vw";

    petal.style.fontSize = 18 + Math.random() * 15 + "px";

    petal.style.animationDuration = 3 + Math.random() * 3 + "s";

    document.body.appendChild(petal);

    petal.addEventListener("animationend", function () {
      petal.remove();
    });

    count++;

    if (count >= 40) {
      clearInterval(timer);
    }
  }, 200);
}
