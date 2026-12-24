// Opens the app screenshots full size in a popup, with next / previous.
// Without this script the links simply open the picture.
(function () {
  const links = [...document.querySelectorAll(".shots a")];
  if (!links.length || !window.HTMLDialogElement) return;

  const box = document.createElement("dialog");
  box.className = "viewer";
  box.setAttribute("aria-label", "Screenshot");
  box.innerHTML = `<figure><img alt="" width="1080" height="2160" /><figcaption aria-live="polite"></figcaption></figure>
    <button class="viewer-btn close" aria-label="Close">&#10005;</button>
    <button class="viewer-btn prev" aria-label="Previous screenshot">&#8249;</button>
    <button class="viewer-btn next" aria-label="Next screenshot">&#8250;</button>`;
  document.body.append(box);
  const img = box.querySelector("img");
  const caption = box.querySelector("figcaption");
  let at = 0;
  let opener = null;

  function show(i) {
    at = (i + links.length) % links.length;
    const dark = document.documentElement.dataset.theme === "dark";
    const small = links[at].querySelector(dark ? ".when-dark" : ".when-light");
    img.src = dark ? links[at].dataset.dark : links[at].href;
    img.alt = small.alt;
    // The small picture shows until the large one has loaded.
    img.style.backgroundImage = `url("${small.currentSrc || small.src}")`;
    caption.textContent = `${links[at].parentElement.querySelector("figcaption").textContent} (${at + 1} of ${links.length})`;
  }

  links.forEach((a, i) =>
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // open in a new tab as usual
      e.preventDefault();
      show(i);
      opener = a;
      box.showModal();
      document.documentElement.classList.add("viewing");
    })
  );
  box.addEventListener("close", () => {
    document.documentElement.classList.remove("viewing");
    opener.focus({ preventScroll: true });
  });
  box.querySelector(".prev").onclick = () => show(at - 1);
  box.querySelector(".next").onclick = () => show(at + 1);
  box.addEventListener("click", (e) => {
    if (!e.target.closest("img, .prev, .next")) box.close();
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });

  // Swipe left / right on phones.
  let x = null;
  box.addEventListener("touchstart", (e) => (x = e.touches.length === 1 ? e.touches[0].clientX : null), { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x;
    x = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
