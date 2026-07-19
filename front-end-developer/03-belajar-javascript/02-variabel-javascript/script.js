console.log("Belajar Variabel di JavaScript");
// Variabel adalah tempat untuk menyimpan data

// Variabel dengan Let
let nama = "Bayu Purwodani";
console.log(nama);
// Ubah nilai variabel nama
nama = "Omatsuri Mambo";
console.log(nama);
// Prilaku variabel let bersifat block scope
let jenisKelamin = "Laki-laki";
{
  let jenisKelamin = "Perempuan"; // Variabel jenisKelamin ini hanya berlaku di dalam blok
  console.log("Di dalam blok: " + jenisKelamin); // Output: Perempuan
}
console.log("Di luar blok: " + jenisKelamin); // Output: Laki-laki

// Variabel dengan Var
var umur = 19;
console.log(umur);
// Ubah nilai variabel umur
umur = 20;
console.log(umur);
// Prilaku variabel var bersifat function scope
var alamat = "Desa Sei Lumut Dusun II";
{
  var alamat = "Jepang"; // Variabel alamat ini berlaku di seluruh fungsi atau global
  console.log("Di dalam blok: " + alamat); // Output: Jepang
}
console.log("Di luar blok: " + alamat); // Output: Jepang

// Kasus khusus variabel tanpa deklarasi Let atau Var
status = "Mahasiswa"; // Secara otomatis menjadi variabel global
{
  status = "Pelajar"; // Mengubah nilai variabel global
  console.log("Di dalam blok: " + status); // Output: Pelajar
}
console.log("Di luar blok: " + status);

// Variabel dengan Const
const negara = "Indonesia";
console.log(negara);
// Variabel const tidak bisa diubah nilainya
