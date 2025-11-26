let myName = "Ghoniyul Bayani Ulil Azizah";
const myAge = 17;
console.log("Nama: " + myName); 
console.log("Umur: " + myAge + " tahun"); 
document.getElementById("nama-saya").innerHTML = "Halo, nama saya " + myName + "."; 
document.getElementById("info-diri").innerHTML = "Saya berusia " + myAge + " tahun dan suka belajar pemrograman.";
function showAlert() {
    alert("Anda telah mengklik tombol!");
}