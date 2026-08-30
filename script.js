const PASS = "Love";
const lock = document.getElementById("lockScreen");
const main = document.getElementById("mainSite");
const form = document.getElementById("passwordForm");
const input = document.getElementById("passwordInput");
const error = document.getElementById("wrongPassword");
const startBtn = document.getElementById("startBtn");
const modal = document.getElementById("musicModal");
const musicBtn = document.getElementById("musicBtn");
const closeMusic = document.getElementById("closeMusic");

form.addEventListener("submit", e => {
  e.preventDefault();
  if (input.value.trim() === PASS) {
    lock.classList.add("hidden");
    main.classList.remove("hidden");
    window.scrollTo({top:0, behavior:"instant"});
  } else {
    error.classList.add("show");
    input.value = "";
    input.focus();
  }
});

startBtn.addEventListener("click", () => {
  document.querySelector(".letter").scrollIntoView({behavior:"smooth"});
});

musicBtn.addEventListener("click", () => modal.classList.remove("hidden"));
closeMusic.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

// Gentle reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, {threshold:.12});

document.querySelectorAll(".reveal").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(28px)";
  el.style.transition = "opacity .8s ease, transform .8s ease";
  observer.observe(el);
});
