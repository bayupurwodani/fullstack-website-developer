console.log("Belajar Operasi String di JavaScript");

// 1. Menggunakan CharAt()
let dataString = "abcd";
let dataChar = dataString.charAt(0);
console.log(`Character pada posisi 0 adalah ${dataChar}`);
dataChar = dataString.charAt(1);
console.log(`Character pada posisi 1 adalah ${dataChar}`);
dataChar = dataString.charAt(2);
console.log(`Character pada posisi 2 adalah ${dataChar}`);
dataChar = dataString.charAt(3);
console.log(`Character pada posisi 3 adalah ${dataChar}`);
dataChar = dataString.charAt(4);
console.log(`Character pada posisi 4 adalah ${dataChar}`); // Output: Character pada posisi 4 adalah (kosong)

// 2. Menggabungkan String
let namaDepan = "Bayu";
let namaBelakang = "Purwodani";

let namaLengkap = namaDepan.concat(" ", namaBelakang);
console.log(namaLengkap);

// 3. Mengambil Indeks
console.log(namaLengkap.indexOf("B"));
console.log(namaLengkap.indexOf("P"));
console.log(namaLengkap.indexOf("a"));
console.log(namaLengkap.indexOf("z")); // Output: -1 (karakter tidak ditemukan)

// 4. Mengambil Substring
let str = "Hello World";
let substring1 = str.substring(0, 5);
console.log(substring1);
let substring2 = str.substring(6);
console.log(substring2);

// 5. Slice String
let slice1 = str.slice(0, 5);
console.log(slice1);
let slice2 = str.slice(6);
console.log(slice2);

// 6. Replace String
let replacedString = str.replace("World", "JavaScript");
console.log(replacedString);

// 7. Menggunakan metode toUpperCase() dan toLowerCase()
let upperCaseStr = str.toUpperCase();
console.log(upperCaseStr); // Output: HELLO WORLD
let lowerCaseStr = str.toLowerCase();
console.log(lowerCaseStr); // Output: hello world

// 8. Menggunakan metode includes()
console.log(str.includes("Hello")); // Output: true
console.log(str.includes("JavaScript")); // Output: false

// 9. Menggunakan metode startsWith() dan endsWith()
console.log(str.startsWith("Hello")); // Output: true
console.log(str.endsWith("World")); // Output: true
console.log(str.startsWith("World")); // Output: false
console.log(str.endsWith("Hello")); // Output: false

// 10. Extract data String ke Number
let strNumber = "12345";
let number = parseInt(strNumber);
console.log(number); // Output: 12345
console.log(typeof number); // Output: number

let strFloat = "3.14";
let floatNumber = parseFloat(strFloat);
console.log(floatNumber); // Output: 3.14
console.log(typeof floatNumber); // Output: number
