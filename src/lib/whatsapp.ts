export function createWhatsappLink(phone: string, message: string): string {
  if (!/^[1-9]\d{7,14}$/.test(phone)) throw new Error("Nomor WhatsApp tujuan tidak valid");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

interface ConsultationMessageFields {
  nama: string;
  wa: string;
  email: string;
  produk: string;
  estimasi: string;
  statusMerek: string;
  pesan: string;
}

export function createConsultationMessage(fields: ConsultationMessageFields): string {
  return [
    "Halo, saya ingin konsultasi maklon.",
    "",
    `Nama: ${fields.nama}`,
    `No. WhatsApp: ${fields.wa}`,
    `Email: ${fields.email || "-"}`,
    `Jenis Produk: ${fields.produk}`,
    fields.estimasi ? `Jumlah: ${fields.estimasi} pcs` : "Jumlah belum ditentukan",
    `Status Merek: ${fields.statusMerek}`,
    `Pesan: ${fields.pesan}`,
  ].join("\n");
}
