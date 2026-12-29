export function initConsultationDialog(root: HTMLElement) {
  if (root.hasAttribute("data-ready")) return;
  const dialog = root.querySelector<HTMLDialogElement>("[data-consult-dialog]")!;
  const title = dialog.querySelector("h2")!;
  const description = dialog.querySelector("p")!;
  const link = dialog.querySelector("a")!;

  root.querySelectorAll<HTMLButtonElement>("[data-detail]").forEach((button) => {
    button.disabled = false;
    button.querySelector<HTMLElement>("[data-detail-label]")!.hidden = false;
    button.addEventListener("click", () => {
      title.textContent = button.dataset.title!;
      description.textContent = button.dataset.detail!;
      link.href = button.dataset.link!;
      dialog.showModal();
    });
  });
  root.setAttribute("data-ready", "");
}
