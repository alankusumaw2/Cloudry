
// NOMOR WHATSAPP ADMIN LAUNDRY
// Ganti dengan nomor WhatsApp bisnis kamu
const nomorAdmin = "622312012724";

// FORMAT RUPIAH
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// AMBIL ELEMEN FORM
const form = document.getElementById("laundryForm");
const layanan = document.getElementById("jenisLayanan");
const berat = document.getElementById("berat");
const totalHarga = document.getElementById("totalHarga");

// HITUNG TOTAL HARGA
function hitungHarga() {

    const hargaPerKg = Number(
        layanan.options[layanan.selectedIndex].dataset.price
    );

    const jumlahBerat = Number(berat.value);

    const total = hargaPerKg * jumlahBerat;

    totalHarga.textContent = formatRupiah(
        Number.isFinite(total) ? total : 0
    );

}

// UPDATE HARGA JIKA LAYANAN ATAU BERAT BERUBAH
layanan.addEventListener("change", hitungHarga);
berat.addEventListener("input", hitungHarga);

// KIRIM PESANAN KE WHATSAPP
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const catatan = document.getElementById("catatan").value.trim();

    const jenis = layanan.value;
    const hargaPerKg = Number(
        layanan.options[layanan.selectedIndex].dataset.price
    );

    const jumlahBerat = Number(berat.value);
    const total = hargaPerKg * jumlahBerat;

    // VALIDASI
    if (
        !nama ||
        !telepon ||
        !alamat ||
        !Number.isFinite(jumlahBerat) ||
        jumlahBerat <= 0
    ) {
        alert("Mohon lengkapi data pemesanan dengan benar.");
        return;
    }

    // FORMAT PESAN
    const pesan = `
HALO FRESHWASH LAUNDRY!

Saya ingin melakukan pemesanan laundry.

DATA PELANGGAN
Nama: ${nama}
Nomor HP: ${telepon}
Alamat: ${alamat}

DETAIL PESANAN
Layanan: ${jenis}
Berat: ${jumlahBerat} kg
Harga per kg: ${formatRupiah(hargaPerKg)}

ESTIMASI TOTAL
${formatRupiah(total)}

Catatan:
${catatan || "Tidak ada"}

Mohon konfirmasi pesanan saya.
Terima kasih.
    `;

    // BUKA WHATSAPP
    const linkWhatsApp =
        "https://wa.me/" +
        nomorAdmin +
        "?text=" +
        encodeURIComponent(pesan);

    window.open(linkWhatsApp, "_blank");

});

// TAMPILKAN HARGA AWAL
hitungHarga();