const tombol = document.getElementById("tombol");
const pesan = document.getElementById("pesan");
const tombolWarna = document.getElementById("warna");
const daftarWarna = ["lightblue", "lightgreen", "pink", "khaki"];
let nomor =0;
const inputNama = document.getElementById("nama");
const tombolSapa = document.getElementById("sapa");
const hasil = document.getElementById("hasil");



tombol.addEventListener("click", function () {
    pesan.textContent = "Halo, Ragah! Kamu baru saja menjalankan JavaScript.";

});

tombolWarna.addEventListener("click", function() {
    document.body.style.backgroundColor = daftarWarna[nomor]
    nomor = (nomor + 1) % daftarWarna.length;
});

tombolSapa.addEventListener("click", function() {
    const nama = inputNama.value.trim();
    if (nama === ""){
        hasil.textContent = "Isi namamu dulu ya";
    } else {
        hasil.textContent = "Halo, " + nama + "!";
    }
});


