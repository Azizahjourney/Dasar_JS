//fungsi tambah
function tambah() {
let number1 = Number(document.getElementById("angka1").value); 
let number2 = Number(document.getElementById("angka2").value); 
//konveksi string ke number 
if (document.getElementById("angka1").value === "" || document.getElementById("angka2").value === "") {
        alert("Mohon masukkan kedua angka!");
        return;
    }
// operasi penjumlahan
let hasil = number1 + number2;
//tampilkan hasil pada elemen dengan id "hasilKalkulasi"
document.getElementById("hasilKalkulasi").textContent = "Hasil: " + hasil;
}
// fungsi pengurangan
function kurang() {
let number1 = Number(document.getElementById("angka1").value); 
let number2 = Number(document.getElementById("angka2").value); 
//konveksi string ke number
if (document.getElementById("angka1").value === "" || document.getElementById("angka2").value === "") {
        alert("Mohon masukkan kedua angka!");
        return;}
// operasi pengurangan
let hasil = number1 - number2;
//tampilkan hasil pada elemen dengan id "hasilKalkulasi"
document.getElementById("hasilKalkulasi").textContent = "Hasil: " + hasil;}
function kali() {
let number1 = Number(document.getElementById("angka1").value); 
let number2 = Number(document.getElementById("angka2").value); 
//konveksi string ke number
if (document.getElementById("angka1").value === "" || document.getElementById("angka2").value === "") {
        alert("Mohon masukkan kedua angka!");
        return;}
// operasi perkalian
let hasil = number1 * number2;
//tampilkan hasil pada elemen dengan id "hasilKalkulasi"
document.getElementById("hasilKalkulasi").textContent = "Hasil: " + hasil;}
function bagi() {
let number1 = Number(document.getElementById("angka1").value); 
let number2 = Number(document.getElementById("angka2").value); 
//konveksi string ke number
if (document.getElementById("angka1").value === "" || document.getElementById("angka2").value === "") {
        alert("Mohon masukkan kedua angka!");
        return;}
// operasi pembagian
let hasil = number1 / number2;
//tampilkan hasil pada elemen dengan id "hasilKalkulasi"
document.getElementById("hasilKalkulasi").textContent = "Hasil: " + hasil;}