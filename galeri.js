document.addEventListener("DOMContentLoaded", () => {

  // ===== 1. Ambil semua card galeri =====
  const cards = document.querySelectorAll(".card");

  // ===== 2. Buat container untuk menampilkan info produk =====
  const infoBox = document.createElement("div");
  infoBox.style.fontSize = "1.1rem";
  infoBox.style.fontWeight = "bold";
  infoBox.style.marginTop = "20px";
  infoBox.style.padding = "15px";
  infoBox.style.background = "#ffe6f4";
  infoBox.style.borderRadius = "10px";
  infoBox.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";

  document.querySelector(".galeri").after(infoBox);

  // ===== 3. Fungsi tampilkan info =====
  const tampilkanInfo = (nama, deskripsi) => {
    infoBox.innerHTML = `
      <h3 style="color:#d426a8; margin: 5px 0;">${nama}</h3>
      <p style="color:#444; margin: 0;">${deskripsi}</p>
    `;
  };

  // ===== 4. Event ke tiap card =====
  cards.forEach(card => {
    const gambar = card.querySelector("img");
    const namaProduk = card.querySelector("h4").textContent;
    const deskripsiProduk = card.querySelector("p").textContent;

    gambar.addEventListener("click", () => {
      tampilkanInfo(namaProduk, deskripsiProduk);
    });

    gambar.addEventListener("mouseover", () => {
      gambar.classList.add("hover-aktif");
    });

    gambar.addEventListener("mouseout", () => {
      gambar.classList.remove("hover-aktif");
    });
  });

});
