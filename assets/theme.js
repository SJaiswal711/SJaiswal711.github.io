const root = document.documentElement, button = document.getElementById("theme");
const label = () => { button.innerHTML = (root.dataset.theme === "dark" ? "Light" : "Dark") + "<span> mode</span>"; };
button.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next; label();
  try { localStorage.setItem("theme", next); } catch (e) {}
});
label();
