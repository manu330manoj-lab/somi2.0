function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  if (input === "bleh bleh") {
    document.getElementById("passwordScreen").style.display = "none";
    document.getElementById("startScreen").classList.remove("hidden");
  } else {
    alert("Wrong password 🥺");
  }
}const startScreen = document.getElementById("startScreen");
const page = document.querySelector(".page");
const music = document.getElementById("bgMusic");
const lines = document.querySelectorAll(".line");
const photo = document.getElementById("photo");
const heartsContainer = document.querySelector(".hearts");

const photos = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
let photoIndex = 0;

/* Start */
startScreen.addEventListener("click", () => {
  startScreen.style.display = "none";
  page.classList.remove("hidden");
  music.play();
  revealText();
  startSlideshow();
  startHearts();
});

/* Slow text reveal */
function revealText() {
  lines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add("show");
    }, index * 1800);
  });
}

/* Smooth photo crossfade */
function startSlideshow() {
  setInterval(() => {
    photo.style.opacity = 0;
    setTimeout(() => {
      photoIndex = (photoIndex + 1) % photos.length;
      photo.src = photos[photoIndex];
      photo.style.opacity = 1;
    }, 800);
  }, 4000);
}

/* Floating hearts */
function startHearts() {
  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 6 + Math.random() * 4 + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }, 500);
}