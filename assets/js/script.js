//membuat variabel (let  dan const)
//let jumlah = 2;
//console.log(jumlah);

//jumlah = 5;
//console.log(jumlah);

//const namakampus = "POLMAN";
//console.log(namakampus);

//namakampus ="UBB";
//console.log(namakampus);

//tipe data (String)
//let nama = "Alex";
//console.log(typeof nama);

//tipe data number
//let umur = 17;
//console.log(typeof umur);

//tipe data (boolean)
//let lulus = true;
//console.log(typeof lulus);

//let angka = Number(prompt("Masukkan angka:"));
//console.log(angka+2);

//Percabangan (If, If else, Else if)
//let nilai = 80;
//if (nilai >= 60){
//  console.log("Lulus");
//}
//let nilai = Number(prompt("Masukkan nilai"));
//if (nilai >= 80) {
  //console.log("A");
//} else if (nilai >= 70) {
  //console.log("B");
//} else if (nilai >= 60) {
  //console.log("C");
//}else{
   // console.log("D");
//}
// 1. Membuat variabel
const namaToko1 = "Digital Store";
const namaProduk = "Tas Laptop";
const hargaSatuan = 100000;

// 2. Input jumlah pembelian
let jumlahBeli = Number(prompt("Masukkan jumlah pembelian:"));

// 3. Menghitung total belanja
let totalBelanja = hargaSatuan * jumlahBeli;

// 4. Menentukan diskon
let diskon = 0;

if (totalBelanja >= 500000) {
    diskon = 15;
} else if (totalBelanja >= 250000) {
    diskon = 10;
} else {
    diskon = 0;
}

// 5. Menghitung potongan harga
let potonganHarga = totalBelanja * diskon / 100;

// 6. Menghitung total pembayaran
let totalBayar = totalBelanja - potonganHarga;

// 7. Menampilkan hasil
console.log("===== " + namaToko1 + " =====");
console.log("Nama Produk    :", namaProduk);
console.log("Harga Satuan   : Rp" + hargaSatuan);
console.log("Jumlah Beli    :", jumlahBeli);
console.log("Total Belanja  : Rp" + totalBelanja);
console.log("Diskon         :", diskon + "%");
console.log("Potongan Harga : Rp" + potonganHarga);
console.log("Total Bayar    : Rp" + totalBayar);