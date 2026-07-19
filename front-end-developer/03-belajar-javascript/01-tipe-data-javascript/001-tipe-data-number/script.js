console.log("Tipe Data Number di JavaScript");

// Tipe data number digunakan untuk merepresentasikan angka, baik bilangan bulat maupun bilangan desimal. Dalam JavaScript, tipe data number menggunakan format floating-point 64-bit sesuai dengan standar IEEE 754.

// Contoh penggunaan tipe data number
let angkaInteger = 16; // Bilangan bulat - Integer
console.log(typeof angkaInteger); // Output: number

let angkaFloat = 3.14; // Bilangan desimal - Float
console.log(typeof angkaFloat); // Output: number

let angkaBigInt = 123456789n; // BigInt untuk bilangan yang sangat besar
console.log(typeof angkaBigInt); // Output: bigint

// Menggunakan tipe data number

// Parse Integer
let angka1 = 3.14;
console.log(parseInt(angka1)); // Output: 3 (mengubah ke bilangan bulat)

// Parse Float
let angka2 = 3.14;
console.log(parseFloat(angka2)); // Output: 3.14 (mengubah ke bilangan desimal)

// String
let angka3 = "42.10"; // Hasilnya adalah string "42.10" karena operator + menggabungkan string
console.log(angka3); // Output: "42.10"
console.log(parseInt(angka3) + 8); // Output: 50 (mengubah string ke number)
console.log(parseFloat(angka3) + 8); // Output: 50.1 (mengubah string ke number)
