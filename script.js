const root = document.documentElement;
const app = document.getElementById("app");
const themeToggle = document.getElementById("themeToggle");
const userPref =
  localStorage.getItem("theme") ||
  (window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark");
setTheme(userPref);
themeToggle.addEventListener("click", () => {
  setTheme(
    document.documentElement.getAttribute("data-theme") === "light"
      ? "dark"
      : "light"
  );
});
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("theme", t);
  themeToggle.textContent = t === "light" ? "🌙" : "☀️";
}

const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((r) => io.observe(r));

document.getElementById("year").textContent = new Date().getFullYear();

function downloadCV() {
  const blob = new Blob(
    [
      `CV - Benziane Younes\nFrontend Developer\nEmail: younesbenziane17@gmail.com\nSkills: HTML, CSS, Bootstrap, Tailwind, JS, TS, React`,
    ],
    { type: "text/plain" }
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Benziane_Younes_CV.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function contactSubmit() {
  const n = document.getElementById("name").value || "—";
  const e = document.getElementById("email").value || "—";
  const m = document.getElementById("message").value || "—";
  alert(
    `Thanks ${n}! Message received. (This is a demo contact; wire this to your email service.)`
  );
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}
