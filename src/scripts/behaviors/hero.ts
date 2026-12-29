export function initHero(root: HTMLElement) {
  if (root.hasAttribute("data-ready")) return;
  const slides = root.querySelectorAll<HTMLElement>("[data-slide]");
  const controls = root.querySelectorAll<HTMLButtonElement>("[data-slide-control]");
  controls.forEach((button, index) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      slides.forEach((slide, i) => {
        slide.hidden = i !== index;
      });
      controls.forEach((control, i) => control.setAttribute("aria-pressed", String(index === i)));
    });
  });
  root.setAttribute("data-ready", "");
}
