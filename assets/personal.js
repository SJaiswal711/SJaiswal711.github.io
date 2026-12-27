// Unfinished parts show everywhere except on the live site.
{
  const page = document.documentElement;
  if (location.hostname !== "sjaiswal711.github.io") page.classList.add("own", "editing");
  // the menu lists only the sections that can be seen
  const menu = () => document.querySelectorAll('.top nav a[href^="#"]').forEach(a => {
    const part = document.querySelector(".personal " + a.getAttribute("href"));
    if (part) a.hidden = getComputedStyle(part).display === "none";
  });
  document.addEventListener("click", e => {
    if (e.target.id !== "as-visitor") return;
    e.target.textContent = page.classList.toggle("editing") ? "See it as a visitor" : "Show the dashed boxes";
    menu();
  });
  document.addEventListener("error", () => setTimeout(menu), true);
  addEventListener("load", menu); menu();
}

// Late-night question: the bubble opens it, "Another question?" picks a new one, and none repeats until all have been seen.
{
  let left = [];
  document.addEventListener("click", e => {
    const b = e.target.closest(".wake, .more, .sleep"); if (!b) return;
    const part = b.closest("section"), box = part.querySelector(".thought"), ask = box.querySelector(".ask"), wake = part.querySelector(".wake");
    if (b.classList.contains("more")) {
      const all = [...part.querySelectorAll(".questions li")].map(q => q.textContent);
      if (!left.length) left = all.filter(q => q !== ask.textContent);
      ask.textContent = left.splice(Math.floor(Math.random() * left.length), 1)[0] || all[0];
      return;
    }
    box.hidden = b.classList.contains("sleep") || !box.hidden;
    wake.setAttribute("aria-expanded", !box.hidden);
    if (b.classList.contains("sleep")) wake.focus();
  });
}

// Banner: shows every banner photo that exists, one after another. With none, it shows the drawings.
window.startSlides = () => {
  const box = document.querySelector(".slides"); if (!box || box.dataset.on) return; box.dataset.on = "yes";
  const dots = box.querySelector(".dots"), pause = box.querySelector(".pause"), seconds = 6;
  let at = 0, from = 0, stopped = matchMedia("(prefers-reduced-motion: reduce)").matches, over = false;
  const set = () => { const mine = [...box.querySelectorAll(".wide")].filter(i => i.naturalWidth > 1); return mine.length ? mine : [...box.querySelectorAll(".drawing")]; };
  const show = n => {
    const all = set(); at = (n + all.length) % all.length;
    box.querySelectorAll("img").forEach(i => { const on = i === all[at]; i.classList.toggle("now", on); i.setAttribute("aria-hidden", !on); });
    if (dots.children.length !== all.length) dots.replaceChildren(...all.map((_, k) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Photo " + (k + 1)); b.onclick = () => show(k); return b; }));
    [...dots.children].forEach((b, k) => b.setAttribute("aria-current", k === at));
    box.classList.toggle("one", all.length < 2);
  };
  const label = () => { pause.textContent = stopped ? "Play" : "Pause"; };
  pause.onclick = () => { stopped = !stopped; label(); };
  box.querySelector(".prev").onclick = () => show(at - 1);
  box.querySelector(".next").onclick = () => show(at + 1);
  box.onpointerenter = e => { over = e.pointerType === "mouse"; }; box.onpointerleave = () => { over = false; };
  box.addEventListener("touchstart", e => { from = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - from; if (Math.abs(d) > 40) show(at + (d < 0 ? 1 : -1)); });
  box.addEventListener("load", () => show(0), true);
  const timer = setInterval(() => { if (!box.isConnected) clearInterval(timer); else if (!stopped && !over && !document.hidden && !box.contains(document.activeElement)) show(at + 1); }, seconds * 1000);
  label(); show(0);
};
startSlides();
