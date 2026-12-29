export function initNavigation(root: HTMLElement) {
  if (root.hasAttribute("data-ready")) return;
  const toggle = root.querySelector<HTMLButtonElement>("#mobile-menu-btn")!;
  const menu = root.querySelector<HTMLElement>("nav")!;
  const desktop = matchMedia("(min-width: 64rem)");

  function setMenu(open: boolean) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menu.classList.toggle("hidden", !open);
    if (!open) menu.querySelector("details[open]")?.removeAttribute("open");
  }

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  root.querySelector<HTMLElement>("[data-menu-fallback]")!.hidden = true;
  toggle.hidden = false;
  desktop.addEventListener("change", () => setMenu(false));
  root.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const group = menu.querySelector<HTMLDetailsElement>("details[open]");
    if (group) {
      group.open = false;
      group.querySelector("summary")?.focus();
    } else if (!desktop.matches) {
      setMenu(false);
      toggle.focus();
    }
  });
  root.addEventListener("focusout", (event) => {
    if (!(event.relatedTarget instanceof Node)) return;
    if (!root.contains(event.relatedTarget)) setMenu(false);
    const group = menu.querySelector<HTMLDetailsElement>("details[open]");
    if (group && !group.contains(event.relatedTarget)) group.open = false;
  });
  document.addEventListener("click", (event) => {
    if (
      event.target instanceof Element &&
      (!root.contains(event.target) || event.target.closest("a"))
    )
      setMenu(false);
  });
  root.setAttribute("data-ready", "");
}
