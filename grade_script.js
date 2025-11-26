function cekNilai() {
    const nilaiInput = document.getElementById("nilaiSiswa").value;
    const nilaiSiswa = Number(nilaiInput);
    const hasilElement = document.getElementById("hasilGrade");
    let grade = "";
    if (isNaN(nilaiSiswa) || nilaiSiswa < 0 || nilaiSiswa > 100) { //Fungsi isNaN) adalah (Is Not a Number)
        grade = "Nilai tidak valid.";
    } else if (nilaiSiswa >= 90) {
        grade = "A (Sangat Baik)";
    } else if (nilaiSiswa >= 80) { 
        grade = "B (Baik)";
    } else if (nilaiSiswa >= 70) { 
        grade = "C (Cukup)";
    } else if (nilaiSiswa >= 60) { 
        grade = "D (Kurang)";
    } else { 
        grade = "E (Gagal)";
    }
    if (hasilElement) {
        hasilElement.textContent = `Grade: ${grade}`;//Grade: ${grade}`: Ini adalah (string yang diapit oleh backticks ` `)

    }
}
