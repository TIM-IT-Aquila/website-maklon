import { initNavigation } from "./behaviors/navigation";
import { observeReveal } from "./reveal";

document.querySelectorAll<HTMLElement>("[data-navbar]").forEach(initNavigation);
document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((root) => {
  if (root.hasAttribute("data-reveal-ready")) return;
  root.setAttribute("data-reveal-ready", "");
  observeReveal(root.querySelectorAll<HTMLElement>(".reveal-up"));
});
