"use strict";

const STORAGE_KEY = "kopi-nusa-preferensi-kontak";
const form = document.querySelector("#form-kontak");
const statusForm = document.querySelector("#form-status");
const preview = document.querySelector("#preview-form");

const fields = ["nama", "email", "telepon", "paket", "pesan", "setuju"].map((id) => document.querySelector("#" + id));
const topikInputs = document.querySelectorAll('input[name="topik"]');
const tombolSimpan = document.querySelector("#simpan-preferensi");
const tombolHapus = document.querySelector("#hapus-preferensi");

function getFieldError(field) {
  const validity = field.validity;
  if (validity.valueMissing) {
    if (field.type === "checkbox") return "Konfirmasi persetujuan wajib dicentang.";
    return "Bagian ini wajib diisi.";
  }
  if (validity.typeMismatch) return "Format email belum benar.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch) return "Format nomor telepon belum sesuai (contoh: 081234567890).";
  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector("#" + field.id + "-error");
  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");
  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

fields.forEach((field) => {
  field.addEventListener("input", () => validasiField(field));
  if (field.type === "checkbox" || field.tagName === "SELECT") {
    field.addEventListener("change", () => validasiField(field));
  }
});

topikInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const topikError = document.querySelector("#topik-error");
    const valid = Array.from(topikInputs).some((i) => i.checked);
    if (topikError) {
      topikError.textContent = valid ? "" : "Pilih topik pertanyaan.";
    }
  });
});

function simpanPreferensi() {
  const data = new FormData(form);
  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
  statusForm.textContent = "Preferensi berhasil disimpan ke localStorage.";
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (!tersimpan) return;
    const preferensi = JSON.parse(tersimpan);
    if (preferensi.paket) {
      document.querySelector("#paket").value = preferensi.paket;
    }
    if (preferensi.topik) {
      const topikInput = document.querySelector(`input[name="topik"][value="${preferensi.topik}"]`);
      if (topikInput) topikInput.checked = true;
    }
    statusForm.textContent = "Preferensi dimuat kembali dari localStorage.";
  } catch (error) {
    console.warn("Data localStorage tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
    statusForm.textContent = "Data preferensi rusak dan sudah dihapus.";
  }
}

if (tombolSimpan) tombolSimpan.addEventListener("click", simpanPreferensi);
if (tombolHapus) {
  tombolHapus.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    statusForm.textContent = "Preferensi berhasil dihapus.";
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const semuaValid = fields.every((field) => validasiField(field));
  const topikValid = Array.from(topikInputs).some((input) => input.checked);
  const topikError = document.querySelector("#topik-error");
  if (!topikValid && topikError) {
    topikError.textContent = "Pilih topik pertanyaan.";
  }

  if (!semuaValid || !topikValid || !form.checkValidity()) {
    statusForm.textContent = "Periksa kembali field yang ditandai.";
    form.reportValidity();
    const invalidField = form.querySelector(":invalid");
    if (invalidField) invalidField.focus();
    return;
  }

  const data = new FormData(form);
  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Telepon: ${data.get("telepon") || "-"}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Waktu: ${data.get("waktu") || "-"}`,
    `Pesan: ${data.get("pesan")}`,
    `Persetujuan: Disetujui`,
  ].join("\n");
  statusForm.textContent = "Form valid dan preview berhasil ditampilkan.";
});

muatPreferensi();

function validasiTopik() {
  const topikError = document.querySelector("#topik-error");
  const checkedInput = Array.from(topikInputs).find((input) => input.checked);
  const pesan = checkedInput ? "" : "Pilih topik pertanyaan.";

  topikInputs.forEach((input) => input.setCustomValidity(pesan));
  if (topikError) {
    topikError.textContent = pesan;
  }
  return Boolean(checkedInput);
}
