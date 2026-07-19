# 📘 Catatan: Atribut HTML Lengkap

Atribut HTML digunakan untuk memberikan informasi tambahan pada elemen HTML. Format umumnya:

```html
<tag atribut="nilai">Konten</tag>
```

---

## 🧱 Atribut Global (Bisa Digunakan di Hampir Semua Elemen)

| Atribut           | Fungsi                                              |
| ----------------- | --------------------------------------------------- |
| `id`              | Memberi identitas unik pada elemen                  |
| `class`           | Mengelompokkan elemen untuk styling atau JavaScript |
| `style`           | Menambahkan CSS langsung ke elemen                  |
| `title`           | Menampilkan tooltip saat hover                      |
| `hidden`          | Menyembunyikan elemen dari tampilan                 |
| `tabindex`        | Menentukan urutan tab navigasi                      |
| `contenteditable` | Membuat elemen bisa diedit langsung di browser      |
| `draggable`       | Menentukan apakah elemen bisa diseret (drag)        |
| `lang`            | Menentukan bahasa konten elemen                     |
| `dir`             | Menentukan arah teks (`ltr`, `rtl`)                 |

---

## 🔗 Atribut untuk Tautan (`<a>`)

| Atribut    | Fungsi                                           |
| ---------- | ------------------------------------------------ |
| `href`     | URL tujuan tautan                                |
| `target`   | Cara membuka tautan (`_blank`, `_self`, dll.)    |
| `rel`      | Hubungan antara dokumen dan tautan               |
| `download` | Meminta browser mengunduh file, bukan membukanya |

```html
<a href="https://example.com" target="_blank" rel="noopener">Kunjungi Situs</a>
```

---

## 🖼️ Atribut untuk Gambar (`<img>`)

| Atribut   | Fungsi                                     |
| --------- | ------------------------------------------ |
| `src`     | Sumber gambar                              |
| `alt`     | Teks alternatif jika gambar gagal dimuat   |
| `width`   | Lebar gambar                               |
| `height`  | Tinggi gambar                              |
| `loading` | Strategi pemuatan gambar (`lazy`, `eager`) |

```html
<img src="foto.jpg" alt="Foto profil" width="200" height="200" />
```

---

## 🧾 Atribut untuk Formulir (`<form>`, `<input>`, `<textarea>`, `<select>`)

| Atribut       | Fungsi                                             |
| ------------- | -------------------------------------------------- |
| `action`      | URL tujuan pengiriman data                         |
| `method`      | Metode pengiriman (`GET`, `POST`)                  |
| `type`        | Jenis input (`text`, `email`, `password`, dll.)    |
| `name`        | Nama elemen untuk dikirim ke server                |
| `value`       | Nilai default atau yang dikirim                    |
| `placeholder` | Teks petunjuk di dalam input                       |
| `required`    | Menandai input wajib diisi                         |
| `readonly`    | Membuat input hanya bisa dibaca                    |
| `disabled`    | Menonaktifkan input                                |
| `maxlength`   | Batas maksimum karakter                            |
| `min`, `max`  | Batas nilai numerik                                |
| `step`        | Langkah nilai numerik                              |
| `checked`     | Menandai input radio/checkbox sebagai terpilih     |
| `multiple`    | Mengizinkan banyak pilihan (pada file atau select) |
| `autofocus`   | Fokus otomatis saat halaman dimuat                 |

```html
<input type="text" name="username" placeholder="Masukkan nama" required />
```

---

## 🎛️ Atribut untuk Media (`<audio>`, `<video>`)

| Atribut    | Fungsi                               |
| ---------- | ------------------------------------ |
| `src`      | Sumber media                         |
| `controls` | Menampilkan kontrol pemutar          |
| `autoplay` | Memutar otomatis saat halaman dimuat |
| `loop`     | Memutar ulang secara terus-menerus   |
| `muted`    | Memulai dalam keadaan tanpa suara    |
| `poster`   | Gambar pratinjau untuk video         |

```html
<video src="video.mp4" controls autoplay muted></video>
```

---

## 🧠 Atribut Khusus Lainnya

| Atribut   | Elemen     | Fungsi                                            |
| --------- | ---------- | ------------------------------------------------- |
| `colspan` | `<td>`     | Menggabungkan kolom dalam tabel                   |
| `rowspan` | `<td>`     | Menggabungkan baris dalam tabel                   |
| `scope`   | `<th>`     | Menentukan cakupan header tabel                   |
| `label`   | `<option>` | Label tampilan untuk pilihan                      |
| `for`     | `<label>`  | Menghubungkan label dengan input berdasarkan `id` |
| `aria-*`  | Semua      | Atribut aksesibilitas (untuk pembaca layar)       |

---

## ✅ Contoh Gabungan

```html
<form action="/submit" method="POST">
  <label for="email">Email:</label>
  <input
    type="email"
    id="email"
    name="email"
    placeholder="you@example.com"
    required
  />
  <button type="submit">Kirim</button>
</form>
```

---

## 📎 Tips Tambahan

- Gunakan atribut **semantik** untuk meningkatkan SEO dan aksesibilitas.
- Hindari penggunaan `style` inline jika bisa menggunakan CSS eksternal.
- Gunakan `aria-*` untuk membuat halaman lebih ramah bagi pengguna dengan kebutuhan khusus.

---

Kalau kamu mau, aku bisa bantu buatkan template Markdown untuk catatan **CSS**, **JavaScript**, atau **struktur data** juga. Mau lanjut ke topik mana?
