export function initProductCatalog(root: HTMLElement) {
  if (root.hasAttribute("data-ready")) return;
  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-product-category-button]"),
  );
  const panels = root.querySelectorAll<HTMLElement>("[data-product-category-panel]");
  const modal = root.querySelector<HTMLDialogElement>("[data-product-modal]")!;
  const modalContent = root.querySelector<HTMLElement>("[data-product-modal-content]")!;

  const scroller = root.querySelector("nav")!;
  function syncCategory() {
    const query = new URL(location.href).searchParams.get("category")?.toLowerCase();
    const selected =
      buttons.find(
        (button) =>
          button.dataset.productCategoryButton === query ||
          button.textContent?.trim().toLowerCase() === query,
      ) ?? buttons[0];
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.productCategoryPanel !== selected.dataset.productCategoryButton;
    });

    scroller.scrollLeft +=
      selected.getBoundingClientRect().left - scroller.getBoundingClientRect().left - 4;
    if (modal.open) modal.close();
  }

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      const url = new URL(location.href);
      url.searchParams.set("category", button.dataset.productCategoryButton!);
      if (url.href !== location.href) history.pushState(null, "", url);
      syncCategory();
    }),
  );
  root
    .querySelectorAll("[data-product-overlay]")
    .forEach((el) => el.setAttribute("aria-hidden", "true"));
  root.querySelectorAll<HTMLButtonElement>("[data-product-group]").forEach((card) => {
    card.addEventListener("click", () => {
      const preview = card.parentElement!.querySelector("[data-product-preview]")!;
      modalContent.replaceChildren(preview.cloneNode(true));
      modal.showModal();
    });
  });
  window.addEventListener("popstate", syncCategory);
  panels.forEach((panel) => panel.querySelector("h2")!.classList.add("sr-only"));
  root.setAttribute("data-ready", "");
  syncCategory();
}
