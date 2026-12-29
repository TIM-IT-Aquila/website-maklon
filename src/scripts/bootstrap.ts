import { initNavigation } from "./behaviors/navigation";
import { observeReveal } from "./reveal";

document.querySelectorAll<HTMLElement>("[data-navbar]").forEach(initNavigation);
document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((root) => {
  observeReveal(root.querySelectorAll<HTMLElement>(".reveal-up"));
});
