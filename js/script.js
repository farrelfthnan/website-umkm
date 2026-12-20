"use strict";

const promoButton = document.querySelector("#promoButton");
const promoText = document.querySelector("#promoText");

if (promoButton) {
  promoButton.addEventListener("click", () => {
    promoButton.textContent = "Promo: Beli 2 gratis tester!";
    if (promoText) {
      promoText.style.display = "block";
    }
    console.log("Promo Kopi Nusa berhasil ditampilkan.");
  });
}
