# 🌐 Pengenalan HTML

## Apa Itu HTML?

**HTML** (HyperText Markup Language) adalah bahasa markah standar yang digunakan untuk menyusun dan menampilkan konten pada halaman web di World Wide Web. HTML bukanlah bahasa pemrograman karena tidak memiliki fitur logika seperti perulangan, pengkondisian, atau pemrosesan data. Sebaliknya, HTML berfokus pada **penyusunan struktur dan presentasi konten** dalam bentuk dokumen hiperteks yang dapat ditampilkan di browser.

### Fungsi Utama HTML

HTML digunakan untuk:

- **Menyusun Struktur Konten**: Menentukan elemen seperti judul (`<h1>` hingga `<h6>`), paragraf (`<p>`), daftar (`<ul>`, `<ol>`), tabel (`<table>`), dan lainnya.
- **Menandai Elemen Penting**: Menyediakan tag untuk elemen seperti gambar (`<img>`), tautan (`<a>`), formulir (`<form>`), dan media lainnya.
- **Memberikan Makna Semantik**: Menggunakan tag semantik seperti `<article>`, `<nav>`, `<header>`, dan `<footer>` untuk memberikan konteks dan struktur yang jelas, sehingga meningkatkan aksesibilitas dan SEO (Search Engine Optimization).

### Komponen Utama HTML

HTML terdiri dari dua komponen inti:

1. **Elemen**  
   Elemen adalah unit dasar dalam HTML yang dibentuk oleh **tag**. Setiap elemen biasanya memiliki:

   - **Tag Pembuka** (contoh: `<p>`): Menandai awal elemen.
   - **Tag Penutup** (contoh: `</p>`): Menandai akhir elemen (beberapa tag seperti `<img>` atau `<br>` tidak memerlukan tag penutup).
   - **Konten**: Isi di antara tag pembuka dan penutup, seperti teks atau elemen lain.
   - Contoh: `<h1>Belajar HTML Dasar</h1>` menunjukkan elemen judul level 1 dengan teks "Belajar HTML Dasar" sebagai konten.

2. **Atribut**  
   Atribut memberikan informasi tambahan tentang elemen dan ditempatkan di dalam tag pembuka. Atribut terdiri dari **nama atribut** dan **nilai atribut** (diletakkan dalam tanda kutip).
   - Contoh: `<img src="gambar.jpg" alt="Deskripsi gambar">`
     - `src="gambar.jpg"`: Atribut `src` menentukan lokasi file gambar.
     - `alt="Deskripsi gambar"`: Atribut `alt` memberikan teks alternatif untuk aksesibilitas.
   - Atribut bersifat opsional, tetapi beberapa elemen memerlukan atribut tertentu agar berfungsi dengan baik.

---

## 🌐 Sejarah HTML

HTML telah berevolusi sejak pertama kali diperkenalkan. Berikut adalah perkembangan utama HTML dari versi awal hingga saat ini:

### HTML 1.0 (1990)

- **Pencipta**: Dikembangkan oleh **Tim Berners-Lee**, seorang peneliti di **CERN** (Conseil Européen pour la Recherche Nucléaire), pada tahun 1990.
- **Karakteristik**:
  - Versi pertama HTML dengan hanya **18 tag** dasar, seperti `<p>`, `<h1>`, dan `<a>`.
  - Terinspirasi dari **SGML** (Standard Generalized Markup Language), sebuah standar penulisan dokumen yang digunakan di CERN.
  - Tujuan utama: Berbagi dokumen ilmiah melalui internet dengan struktur sederhana.
- **Perkembangan**: Pada tahun 1993, HTML diusulkan ke **IETF** (Internet Engineering Task Force) untuk distandarisasi sebagai teknologi web yang dapat digunakan secara luas.

### HTML 2.0 (1994)

- **Pencipta**: Dikembangkan oleh **HTML Working Group** di bawah IETF.
- **Peningkatan**:
  - Menambahkan tag untuk mendukung **tabel**, **image map** (peta gambar interaktif), dan **upload file** melalui formulir.
  - Menjadi standar resmi pertama untuk HTML pada November 1995.
- **Fokus**: Meningkatkan kemampuan HTML untuk mendukung interaksi dasar di web.

### HTML 3.0 (1997)

- **Pencipta**: Dikembangkan oleh **W3C** (World Wide Web Consortium), organisasi yang dipimpin oleh Tim Berners-Lee untuk menstandarisasi teknologi web.
- **Peningkatan**:
  - Memperkenalkan tag baru untuk mendukung presentasi yang lebih kompleks.
  - Menghapus beberapa tag yang dianggap tidak praktis, seperti `<blink>` dan `<marquee>`, karena dianggap mengganggu pengalaman pengguna.
  - Gagal menjadi standar resmi karena kompleksitas implementasi dan kurangnya dukungan penuh dari browser.
- **Catatan**: HTML 3.0 dianggap sebagai langkah transisi menuju standar yang lebih matang.

### HTML 4.0 (1997)

- **Penerbitan**: Desember 1997 oleh W3C.
- **Varian**:
  - **Strict**: Melarang penggunaan tag dan atribut usang untuk mendorong kode yang lebih bersih dan terstandarisasi.
  - **Transitional**: Mengizinkan tag usang untuk kompatibilitas dengan situs web lama.
  - **Frameset**: Mendukung elemen `<frame>` untuk membagi halaman web menjadi beberapa bingkai (frame).
- **Peningkatan**:
  - Mendorong pemisahan konten (HTML) dan gaya (CSS) untuk meningkatkan fleksibilitas dan pemeliharaan kode.
  - Menambahkan dukungan untuk aksesibilitas, seperti atribut `alt` wajib pada tag `<img>`.

### XHTML (1999)

- **Pengenalan**: XHTML (Extensible HyperText Markup Language) adalah versi HTML yang mengikuti aturan ketat **XML**.
- **Karakteristik**:
  - Membutuhkan sintaks yang lebih ketat, seperti penutupan semua tag dan penggunaan huruf kecil untuk tag.
  - Dirancang untuk meningkatkan kompatibilitas dengan teknologi XML dan perangkat baru.
- **Perkembangan**: W3C mengalihkan fokus dari HTML ke XHTML, menyebabkan pengembangan HTML murni terhenti sementara.

### HTML5 (2004–2014)

- **Awal Pengembangan**:
  - Pada tahun 2004, **Mozilla**, **Opera**, dan **Apple** mengusulkan pengembangan HTML baru melalui **WHATWG** (Web Hypertext Application Technology Working Group) karena ketidakpuasan dengan fokus W3C pada XHTML.
  - WHATWG fokus pada kompatibilitas mundur (backward compatibility) dan fitur baru untuk aplikasi web modern.
- **Konflik dan Kolaborasi**:
  - 2006: W3C bergabung dengan WHATWG untuk mengembangkan **HTML5**.
  - 2011: Konflik muncul karena W3C ingin merilis HTML5 sebagai standar final, sedangkan WHATWG mengusulkan **HTML Living Standard** (standar yang terus diperbarui tanpa versi tetap).
  - 2014: W3C merilis HTML5 sebagai standar resmi, sementara WHATWG melanjutkan pengembangan HTML Living Standard.
- **Perjanjian 2019**:
  - W3C dan WHATWG menandatangani perjanjian kerja sama.
  - WHATWG menjadi pengelola utama **HTML Living Standard**, tersedia di [html.spec.whatwg.org](https://html.spec.whatwg.org/).
  - W3C berperan sebagai fasilitator dan mendukung standardisasi.

---

## 🌐 Pengenalan HTML5

**HTML5** adalah versi kelima dan saat ini menjadi standar utama HTML yang digunakan untuk menyusun dan menyajikan konten di web. HTML5 diperkenalkan untuk memenuhi kebutuhan aplikasi web modern, seperti multimedia, interaktivitas, dan performa yang lebih baik.

### Karakteristik Utama HTML5

1. **Tag Semantik Baru**:
   - Menambahkan elemen seperti `<article>`, `<section>`, `<nav>`, `<header>`, `<footer>`, dan `<aside>` untuk struktur yang lebih jelas dan mendukung SEO serta aksesibilitas.
2. **Dukungan Multimedia**:
   - Tag `<video>` dan `<audio>` memungkinkan pemutaran media tanpa plugin seperti Flash.
   - Tag `<canvas>` untuk menggambar grafis secara dinamis menggunakan JavaScript.
3. **API Baru**:
   - Mendukung API seperti **Geolocation**, **Web Storage**, **WebSockets**, dan **Drag and Drop** untuk aplikasi web yang lebih interaktif.
4. **Kompatibilitas Mundur**:
   - HTML5 dirancang untuk kompatibel dengan kode HTML lama, memudahkan transisi dari versi sebelumnya.
5. **Peningkatan Formulir**:
   - Menambahkan tipe input baru seperti `email`, `url`, `date`, dan `range`, serta validasi bawaan tanpa JavaScript tambahan.

### Status HTML5 Saat Ini

- **HTML5 (W3C)**: Dirilis sebagai standar resmi pada Oktober 2014 oleh W3C, tetapi tidak lagi diperbarui karena W3C beralih mendukung HTML Living Standard.
- **HTML Living Standard (WHATWG)**: Standar yang terus diperbarui oleh WHATWG, didukung oleh vendor browser utama (Apple, Google, Mozilla, Microsoft). Ini adalah spesifikasi yang digunakan untuk pengembangan web modern.
- **Fokus**: HTML Living Standard menekankan pembaruan berkelanjutan untuk mendukung kebutuhan web yang terus berkembang.

### Mengapa Menggunakan HTML5?

- **Fleksibilitas**: Mendukung berbagai jenis aplikasi web, dari situs statis hingga aplikasi interaktif.
- **Aksesibilitas**: Tag semantik meningkatkan aksesibilitas bagi pengguna dengan kebutuhan khusus.
- **Performa**: Mengurangi ketergantungan pada plugin eksternal seperti Flash.
- **Kompatibilitas**: Didukung oleh semua browser modern (Chrome, Firefox, Safari, Edge).

---

## 🌐 Catatan Penting

- **HTML5 dalam Pembelajaran**: Dalam konteks pembelajaran saat ini, kita akan menggunakan **HTML5** (atau lebih tepatnya HTML Living Standard) karena ini adalah standar terkini yang digunakan oleh pengembang web di seluruh dunia.
- **Sumber Belajar**:
  - Dokumentasi resmi: [WHATWG HTML Living Standard](https://html.spec.whatwg.org/).
  - Tutorial video: Playlist [Web Programming UNPAS](https://youtube.com/playlist?list=PLFIM0718LjIX-K5eeHRImnZhPUMhsw9A7) oleh Sandhika Galih.
  - Sumber lain: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTML) untuk referensi teknis dan contoh kode.
- **Tips untuk Pemula**:
  - Mulailah dengan memahami struktur dasar HTML (tag `<html>`, `<head>`, `<body>`).
  - Eksperimen dengan tag semantik dan atribut untuk membangun halaman web sederhana.
  - Gunakan editor seperti **Visual Studio Code** untuk menulis kode dengan fitur seperti penyorotan sintaks dan pelengkapan otomatis.

---

# 🌐 HTML5

## 🌐 Pengenalan HTML5

**HTML5** adalah versi kelima dan saat ini menjadi standar utama HTML yang digunakan untuk menyusun dan menyajikan konten di web. HTML5 diperkenalkan untuk memenuhi kebutuhan aplikasi web modern, seperti multimedia, interaktivitas, dan performa yang lebih baik.

## Struktur Dasar HTML5

Setiap dokumen HTML5 memiliki struktur dasar yang berfungsi sebagai kerangka untuk membangun halaman web. Struktur ini memastikan bahwa browser dapat memahami dan menampilkan konten dengan benar. Berikut adalah elemen-elemen utama dalam struktur dasar HTML5:

### Komponen Struktur Dasar HTML5

1. **Deklarasi DOCTYPE**

   - Ditulis di baris pertama dokumen: `<!DOCTYPE html>`.
   - Menunjukkan bahwa dokumen menggunakan HTML5, memastikan browser merender halaman sesuai standar terbaru.
   - Tidak peka huruf (case-insensitive), tetapi konvensi modern menggunakan huruf kecil.

2. **Elemen `<html>`**

   - Merupakan elemen akar (root) yang membungkus semua konten HTML.
   - Atribut `lang` biasanya ditambahkan untuk menentukan bahasa dokumen, misalnya `lang="en"` untuk bahasa Inggris atau `lang="id"` untuk bahasa Indonesia.
   - Contoh: `<html lang="id">`.

3. **Elemen `<head>`**

   - Berisi metadata, informasi tentang dokumen yang tidak ditampilkan langsung di halaman web.
   - Elemen umum di dalam `<head>`:
     - `<title>`: Menentukan judul halaman yang muncul di tab browser.
     - `<meta charset="UTF-8">`: Menentukan pengkodean karakter, biasanya UTF-8 untuk mendukung berbagai bahasa.
     - `<meta name="viewport" content="width=device-width, initial-scale=1.0">`: Memastikan halaman responsif di perangkat mobile.
     - `<link>`: Menghubungkan file eksternal seperti CSS.
     - `<script>`: Menghubungkan file JavaScript (meskipun biasanya diletakkan di akhir `<body>`).

4. **Elemen `<body>`**
   - Berisi konten yang ditampilkan di browser, seperti teks, gambar, tautan, formulir, dan elemen lainnya.
   - Semua elemen visual dan interaktif diletakkan di dalam `<body>`.

### Contoh Struktur Dasar HTML5

Berikut adalah contoh kode HTML5 sederhana:

```html
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Halaman Web Sederhana</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <h1>Selamat Datang di Website Saya</h1>
    <p>Ini adalah paragraf pertama saya.</p>
  </body>
</html>
```

### Penjelasan Kode

- `<!DOCTYPE html>`: Mendeklarasikan dokumen sebagai HTML5.
- `<html lang="id">`: Menentukan bahasa dokumen sebagai bahasa Indonesia.
- `<meta charset="UTF-8">`: Memastikan karakter seperti huruf khusus (misalnya, é, ü) ditampilkan dengan benar.
- `<meta name="viewport">`: Membuat halaman responsif untuk berbagai ukuran layar.
- `<title>`: Menentukan judul halaman.
- `<body>`: Berisi konten utama seperti judul (`<h1>`) dan paragraf (`<p>`).

## Tag Semantik HTML5 dan Kegunaannya

**Tag semantik** adalah elemen HTML5 yang memberikan makna atau konteks tentang peran konten dalam halaman web. Berbeda dengan tag non-semantik seperti `<div>` atau `<span>` yang hanya berfungsi sebagai wadah generik, tag semantik membantu:

- **Meningkatkan Aksesibilitas**: Membantu teknologi bantu (seperti pembaca layar) memahami struktur halaman.
- **Mendukung SEO**: Mesin pencari seperti Google lebih mudah mengindeks konten yang terstruktur dengan baik.
- **Memudahkan Pengembangan**: Kode menjadi lebih mudah dibaca dan dipelihara oleh pengembang.

### Tag Semantik Utama dan Kegunaannya

Berikut adalah tag semantik utama di HTML5 beserta fungsinya:

1. **`<header>`**

   - **Kegunaan**: Menandai bagian kepala dari sebuah halaman atau seksi, biasanya berisi logo, judul, atau navigasi.
   - **Contoh Penggunaan**:
     - Header utama situs web dengan menu navigasi.
     - Header di dalam `<article>` untuk judul artikel.
   - **Contoh Kode**:
     ```html
     <header>
       <h1>Judul Website</h1>
       <nav>
         <ul>
           <li><a href="#home">Beranda</a></li>
           <li><a href="#about">Tentang</a></li>
         </ul>
       </nav>
     </header>
     ```

2. **`<nav>`**

   - **Kegunaan**: Menandai area navigasi utama, seperti menu atau daftar tautan.
   - **Contoh Penggunaan**: Menu utama situs, sidebar dengan tautan, atau breadcrumb.
   - **Contoh Kode**:
     ```html
     <nav>
       <ul>
         <li><a href="#home">Beranda</a></li>
         <li><a href="#contact">Kontak</a></li>
       </ul>
     </nav>
     ```

3. **`<main>`**

   - **Kegunaan**: Menandai konten utama halaman yang unik untuk dokumen tersebut. Hanya boleh ada satu `<main>` per halaman.
   - **Contoh Penggunaan**: Konten utama seperti artikel atau postingan blog, tidak termasuk header, footer, atau sidebar.
   - **Contoh Kode**:
     ```html
     <main>
       <h2>Artikel Utama</h2>
       <p>Ini adalah konten utama halaman.</p>
     </main>
     ```

4. **`<article>`**

   - **Kegunaan**: Menandai konten yang berdiri sendiri dan dapat dipahami secara independen, seperti artikel, postingan blog, atau berita.
   - **Contoh Penggunaan**: Postingan blog, ulasan produk, atau item berita.
   - **Contoh Kode**:
     ```html
     <article>
       <h2>Judul Artikel</h2>
       <p>Isi artikel yang berdiri sendiri.</p>
     </article>
     ```

5. **`<section>`**

   - **Kegunaan**: Mengelompokkan konten yang terkait secara tematik, biasanya dengan judul.
   - **Contoh Penggunaan**: Bagian seperti "Tentang Kami", "Layanan", atau bab dalam artikel panjang.
   - **Contoh Kode**:
     ```html
     <section>
       <h2>Tentang Kami</h2>
       <p>Kami adalah perusahaan teknologi inovatif.</p>
     </section>
     ```

6. **`<aside>`**

   - **Kegunaan**: Menandai konten yang terkait tetapi tidak langsung menjadi bagian dari konten utama, seperti sidebar atau catatan samping.
   - **Contoh Penggunaan**: Iklan, kutipan, atau informasi tambahan.
   - **Contoh Kode**:
     ```html
     <aside>
       <h3>Informasi Tambahan</h3>
       <p>Ini adalah sidebar dengan konten terkait.</p>
     </aside>
     ```

7. **`<footer>`**

   - **Kegunaan**: Menandai bagian penutup halaman atau seksi, biasanya berisi informasi seperti hak cipta, kontak, atau tautan sosial media.
   - **Contoh Penggunaan**: Footer situs web atau footer artikel dengan informasi penulis.
   - **Contoh Kode**:
     ```html
     <footer>
       <p>&copy; 2025 Nama Perusahaan. Semua hak dilindungi.</p>
     </footer>
     ```

8. **`<figure>` dan `<figcaption>`**
   - **Kegunaan**:
     - `<figure>`: Mengelompokkan konten media seperti gambar, diagram, atau video.
     - `<figcaption>`: Memberikan keterangan untuk konten di dalam `<figure>`.
   - **Contoh Penggunaan**: Gambar dengan keterangan atau ilustrasi dengan deskripsi.
   - **Contoh Kode**:
     ```html
     <figure>
       <img src="gambar.jpg" alt="Pemandangan" />
       <figcaption>Pemandangan pegunungan pada pagi hari.</figcaption>
     </figure>
     ```

### Manfaat Penggunaan Tag Semantik

- **Aksesibilitas**: Membantu pembaca layar memahami struktur halaman, sehingga lebih mudah diakses oleh pengguna dengan kebutuhan khusus.
- **SEO**: Mesin pencari dapat mengindeks konten dengan lebih baik, meningkatkan peringkat halaman.
- **Kode yang Lebih Bersih**: Struktur semantik membuat kode lebih mudah dipahami dan dipelihara oleh pengembang.
- **Kompatibilitas**: Tag semantik didukung oleh semua browser modern dan memenuhi standar HTML Living Standard.

### Contoh Halaman HTML5 dengan Tag Semantik

Berikut adalah contoh halaman web sederhana yang menggunakan struktur HTML5 dan tag semantik:

```html
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Contoh Halaman HTML5</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header>
      <h1>Website Saya</h1>
      <nav>
        <ul>
          <li><a href="#home">Beranda</a></li>
          <li><a href="#about">Tentang</a></li>
          <li><a href="#contact">Kontak</a></li>
        </ul>
      </nav>
    </header>

    <main>
      <article>
        <h2>Artikel Pertama</h2>
        <p>Ini adalah konten artikel yang berdiri sendiri.</p>
        <figure>
          <img src="gambar.jpg" alt="Ilustrasi" />
          <figcaption>Ilustrasi untuk artikel.</figcaption>
        </figure>
      </article>
      <section>
        <h2>Layanan Kami</h2>
        <p>Kami menyediakan solusi teknologi terbaik.</p>
      </section>
    </main>

    <aside>
      <h3>Informasi Tambahan</h3>
      <p>Berlangganan newsletter kami untuk pembaruan.</p>
    </aside>

    <footer>
      <p>&copy; 2025 Website Saya. Semua hak dilindungi.</p>
    </footer>
  </body>
</html>
```

### Penjelasan Kode

- **`<header>` dan `<nav>`**: Menyusun bagian atas halaman dengan judul dan menu navigasi.
- **`<main>`**: Berisi konten utama, termasuk `<article>` untuk postingan dan `<section>` untuk bagian tematik.
- **`<aside>`**: Menyediakan konten tambahan seperti sidebar.
- **`<footer>`**: Berisi informasi penutup seperti hak cipta.
- **`<figure>` dan `<figcaption>`**: Menambahkan gambar dengan keterangan untuk konteks tambahan.

## Tips untuk Menggunakan Struktur HTML5 dan Tag Semantik

1. **Gunakan Tag Semantik Secara Tepat**: Pastikan tag sesuai dengan peran konten (misalnya, jangan gunakan `<section>` untuk konten yang seharusnya menggunakan `<article>`).
2. **Validasi Kode**: Gunakan alat seperti [W3C Markup Validator](https://validator.w3.org/) untuk memeriksa kesalahan sintaks.
3. **Kombinasikan dengan CSS dan JavaScript**: Tag semantik bekerja lebih baik saat dipadukan dengan CSS untuk gaya dan JavaScript untuk interaktivitas.
4. **Pelajari Referensi**: Gunakan [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Element) untuk memahami semua tag HTML5 dan atributnya.

## Kesimpulan

Struktur dasar HTML5 menyediakan kerangka yang terorganisir untuk membangun halaman web, dengan elemen seperti `<!DOCTYPE html>`, `<html>`, `<head>`, dan `<body>`. Tag semantik seperti `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, dan `<footer>` memberikan makna pada konten, meningkatkan aksesibilitas, SEO, dan kemudahan pemeliharaan kode. Dengan memahami struktur ini dan menggunakan tag semantik dengan benar, Anda dapat membuat halaman web yang lebih terstruktur, mudah diakses, dan sesuai dengan standar modern HTML Living Standard.

---
