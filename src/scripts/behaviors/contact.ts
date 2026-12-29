import { createConsultationMessage, createWhatsappLink } from "../../lib/whatsapp";

export function initContact(form: HTMLFormElement) {
  const notes = form.querySelector("textarea")!;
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
    window.open(
      createWhatsappLink(form.dataset.consultation!, message),
      "_blank",
      "noopener,noreferrer",
    );
  });
  form.hidden = false;
}
