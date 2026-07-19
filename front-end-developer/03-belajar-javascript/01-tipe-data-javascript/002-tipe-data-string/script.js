let dataString = "Data String";
console.log(dataString);

// 1. Escape String
let data1 =
  '\tHai, nama saya Bayu Purwodani dan saya adalah seorang "Mahasiswa Fakultas Ilmu Komputer Jurusan Teknik Informatika".';
console.log(data1);
let data2 =
  'Saat ini saya sedang merasakan sakit yang tidak menyakitkan Fisik tetapi menyakitkan Pikiran bukan karena masalah Percintaan tetapi ini adalah " Anxiety dan Gerd ringan".';
console.log(data2);
let data3 =
  "Oleh karena itu saya menjadi tidak productive lagi pada saat Semester III di perkuliahan saya, dan saya saat ini sudah masuk semeset 4 dan pada hari ini senin 16 Februari 2026 libur menyambut bulan suci Ramadhan. \nSaya harap sebelum saya meninggalkan Dunia ini saya bisa membagikan Ilmu yang saya ketahui.";
console.log(data3);

// 2. Literal String (Template Literal String)
// Studi Kasus
let namaDepan = "Omatsuri";
let namaBelakang = "Mambo";
let umur = 20;
let dataLengkap = namaDepan + " " + namaBelakang + " dengan Umur " + umur; // kurang baik
console.log(typeof dataLengkap);

// Menggunakan Literal
let bioData = `Hi, nama saya ${namaDepan} ${namaBelakang} dengan Umur ${umur} tahun`;
console.log(bioData);
