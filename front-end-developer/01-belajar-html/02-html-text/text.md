# 🏷️ Tag-Tag HTML untuk Teks

Berikut adalah daftar lengkap tag HTML yang digunakan untuk menampilkan, memformat, dan memberi makna pada teks, beserta penjelasannya:
**🔠 1. Tag Heading (<h1> sampai <h6>)**
Tag Heading adalah Tag yang digunakan untuk membuat judul atau subjudul di dalam halaman web.

| Jenis Elemen | Tag                     | Fungsi                        | Ukuran                  |
| ------------ | ----------------------- | ----------------------------- | ----------------------- |
| Heading      | `<h1>`Isi Konten`</h1>` | Membuat Judul utama           | Paling besar            |
| Heading      | `<h2>`Isi Konten`</h2>` | Membuat Sub-Judul dari `<h1>` | Lebih kecil dari `<h1>` |
| Heading      | `<h3>`Isi Konten`</h3>` | Membuat Sub-Judul dari `<h2>` | Lebih kecil dari `<h2>` |
| Heading      | `<h4>`Isi Konten`</h4>` | Membuat Sub-Judul dari `<h3>` | Lebih kecil dari `<h3>` |
| Heading      | `<h5>`Isi Konten`</h5>` | Membuat Sub-Judul dari `<h4>` | Lebih kecil dari `<h4>` |
| Heading      | `<h6>`Isi Konten`</h5>` | Membuat Sub-Judul dari `<h5>` | Lebih kecil dari `<h5>` |

📌 Contoh:

<h1>Belajar HTML Dasar</h1>
<h2>Bersama saya Bayu Purwodani</h2>
---

**📄 2. Tag Paragraf (<p>)**
Tag Paragraf adalah Tag yang digunakan untuk membuat paragraf teks di dalam halaman web.

| Jenis Elemen | Tag                   | Fungsi                | Ukuran  |
| ------------ | --------------------- | --------------------- | ------- |
| Paragraf     | `<p>`Isi Konten`</p>` | Membuat teks paragraf | Default |

📌 Contoh Penggunaan:

<p>Ini adalah paragraf pertama saya.</p>
<p>Hallo, Perkenalkan nama saya Bayu Purwodani.
Saya Mahasiswa Teknik Informatika di Universitas Al-Washliyah Labuhanbatu, Sumatera Utara</p>

> 💡 **Catatan**: Tag `<p>` ketika di tampilkan kedalam website hanya akan menampilkan satu baris! Gunakan tag `<br>` untuk memberikan ENTER.

---

**🔗 3. Tag Tautan (<a>)**
Tag Tautan adalah Tag yang digunakan untuk membuat hyperlink.

| Jenis Elemen | Tag                   | Fungsi                | Ukuran  |
| ------------ | --------------------- | --------------------- | ------- |
| Anchor       | `<a>`Isi Konten`</a>` | Membuat tautan (link) | Default |

📌 Contoh:
<a href="https://example.com">Kunjungi Situs</a>

---

**🧍 4. Tag Penekanan dan Gaya Teks**
| Tag | Fungsi | Tampilan Default |
| <strong> | Penekanan penting | Tebal |
| <em> | Penekanan ringan | Miring |
| <b> | Teks tebal (tanpa makna semantik) | Tebal |
| <i> | Teks miring (tanpa makna semantik) | Miring |
| <u> | Garis bawah | Garis bawah |
| <mark> | Menyorot teks | Latar kuning |
| <small> | Teks kecil | Ukuran lebih kecil |
| <sub> | Subskrip (bawah) | Misalnya: H<sub>2</sub>O |
| <sup> | Superskrip (atas) | Misalnya: x<sup>2</sup> |

📌 Contoh:

<p><strong>Penting:</strong> Simpan dokumen Anda!</p>
<p><em>Catatan:</em> Ini hanya contoh.</p>

🧱 5. Tag Pemisah dan Pemformatan
| Tag | Fungsi |
| <br> | Baris baru (line break) |
| <hr> | Garis horizontal (pemisah konten) |
| <pre> | Menampilkan teks dengan spasi dan baris asli |
| <code> | Menampilkan teks sebagai kode |
| <blockquote> | Kutipan panjang |
| <q> | Kutipan pendek (dalam baris) |
| <abbr> | Singkatan dengan keterangan |
| <cite> | Referensi sumber |
| <dfn> | Definisi istilah |
| <kbd> | Input dari keyboard |
| <samp> | Output dari program |
| <var> | Variabel dalam teks |

📌 Contoh:

<p>Baris pertama<br>Baris kedua</p>
<hr>
<pre>
function hello() {
  console.log("Hello, world!");
}
</pre>

🧾 6. Tag Daftar (List)
| Tag | Fungsi |
| <ul> | Daftar tak berurutan (bullet) |
| <ol> | Daftar berurutan (angka) |
| <li> | Item dalam daftar |
