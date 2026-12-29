export function initProductCatalog(root: HTMLElement) {
  const buttons = root.querySelectorAll<HTMLButtonElement>("[data-product-category-button]");
  const panels = root.querySelectorAll<HTMLElement>("[data-product-category-panel]");
  const modal = root.querySelector<HTMLDialogElement>("[data-product-modal]");
  const modalContent = root.querySelector<HTMLElement>("[data-product-modal-content]");

  function showCategory(id: string) {
    buttons.forEach((button) => {
      const active = button.dataset.productCategoryButton === id;
      button.setAttribute("aria-pressed", String(active));
    });
    panels.forEach((panel) =>
      panel.classList.toggle("hidden", panel.dataset.productCategoryPanel !== id),
    );
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () =>
      showCategory(button.dataset.productCategoryButton ?? ""),
    );
  });

  root
    .querySelectorAll("[data-product-overlay]")
    .forEach((el) => el.setAttribute("aria-hidden", "true"));
  root.querySelectorAll<HTMLButtonElement>("[data-product-group]").forEach((card) => {
    card.addEventListener("click", () => {
      const preview = card.parentElement?.querySelector<HTMLElement>("[data-product-preview]");
      if (!preview || !modal || !modalContent) return;
      modalContent.replaceChildren(preview.cloneNode(true));
      modal.showModal();
    });
  });

  // Buka kategori dari URL ?category=
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("category");
  if (catParam) {
    const matched = Array.from(buttons).find(
      (b) =>
        b.dataset.productCategoryButton === catParam ||
        b.textContent?.trim().toLowerCase() === catParam.toLowerCase(),
    );
    if (matched) showCategory(matched.dataset.productCategoryButton ?? "");
  }
}
