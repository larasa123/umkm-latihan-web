// Menampilkan alert untuk menyapa pengguna
alert("Selamat datang di Laras Collections!");
alert("Terima kasih telah mengunjungi UMKM kami!");

// Variabel konstan untuk nama UMKM
const namaUMKM = "Laras Collections";

// Variabel jumlah produk (menggunakan let agar bisa diubah)
let jumlahProduk = 3; // misalnya awalnya ada 3 produk
console.log("Nama UMKM:", namaUMKM);
console.log("Jumlah produk awal:", jumlahProduk);

// Modifikasi jumlah produk (misalnya menambah stok baru)
jumlahProduk += 2; // sekarang total 5 produk
console.log("Jumlah produk setelah penambahan:", jumlahProduk);

// Variabel tambahan untuk penerapan lain
let jumlahKulot = 2;
let jumlahKargo = 1;
let jumlahJeans = 2;

console.log("Jumlah Kulot:", jumlahKulot);
console.log("Jumlah Kargo:", jumlahKargo);
console.log("Jumlah Jeans:", jumlahJeans);

// Menghitung total produk
let totalProduk = jumlahKulot + jumlahKargo + jumlahJeans;
console.log("Total semua produk:", totalProduk);

// Pesan akhir
console.log(`Terima kasih sudah mendukung ${namaUMKM}!`);

// === Rating Produk (Percabangan) ===
let rating = 4;

if (rating >= 4.5) {
  document.getElementById("hasil-rating").textContent = "★★★★★ Sangat Disarankan";
} else if (rating >= 3) {
  document.getElementById("hasil-rating").textContent = "★★★★ Rekomendasi Biasa";
} else {
  document.getElementById("hasil-rating").textContent = "★ Tidak Direkomendasikan";
}

// === Layanan Unggulan (Perulangan forEach) ===
let layanan = ["Gratis Ongkir", "Bayar di Tempat", "Garansi 30 Hari"];
layanan.forEach(function(item) {
  let li = document.createElement("li");
  li.textContent = "✅ " + item;
  document.getElementById("layanan-list").appendChild(li);
});

// === Cek Kategori Usia (Fungsi dan Percabangan) ===
function cekUsia() {
  let usia = document.getElementById("usia").value;
  let hasil = document.getElementById("hasilUsia");

  if (usia === "") {
    hasil.textContent = "Harap masukkan usia terlebih dahulu.";
  } else if (usia < 18) {
    hasil.textContent = "Anda termasuk kategori: Remaja.";
  } else if (usia <= 35) {
    hasil.textContent = "Anda termasuk kategori: Dewasa Muda.";
  } else {
    hasil.textContent = "Anda termasuk kategori: Dewasa.";
  }
}

// === Validasi Form Pemesanan ===
function cekForm() {
  let nama = document.getElementById("namaProduk").value;
  let jumlah = document.getElementById("jumlah").value;

  if (nama === "" || jumlah === "") {
    alert("Semua kolom wajib diisi!");
    return false;
  }

  if (jumlah <= 0) {
    alert("Jumlah harus lebih dari 0!");
    return false;
  }

  alert("Pemesanan berhasil dikirim!");
  return true;
}