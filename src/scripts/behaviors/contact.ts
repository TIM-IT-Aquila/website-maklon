import { createConsultationMessage, createWhatsappLink } from "../../lib/whatsapp";

export function initContact(root: HTMLElement) {
  if (root.hasAttribute("data-ready")) return;
  const form = root.querySelector<HTMLFormElement>("[data-consultation]")!;
  const draft = form.querySelector<HTMLElement>("[data-draft]")!;
  const retry = draft.querySelector<HTMLAnchorElement>("[data-retry]")!;
  const text = draft.querySelector("textarea")!;
  form.addEventListener("input", () => {
    draft.hidden = true;
    retry.removeAttribute("href");
    text.value = "";
  });
  const notes = form.querySelector<HTMLTextAreaElement>("#pesan")!;
  const count = form.querySelector("#char-count")!;
  notes.addEventListener("input", () => {
    count.textContent = `${notes.value.length} / ${notes.maxLength}`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const message = createConsultationMessage({
      nama: field("nama"),
      wa: field("wa"),
      email: field("email"),
      produk: field("produk"),
      estimasi: field("estimasi"),
      statusMerek: field("statusMerek"),
      pesan: field("pesan"),
    });
    const url = createWhatsappLink(form.dataset.consultation!, message);
    text.value = message;
    retry.href = url;
    draft.hidden = false;
    draft.scrollIntoView({ block: "nearest" });
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      text.focus();
      text.select();
    }
  });
  form.hidden = false;
  root.querySelector<HTMLElement>("[data-contact-fallback]")!.hidden = true;
  root.setAttribute("data-ready", "");
}
