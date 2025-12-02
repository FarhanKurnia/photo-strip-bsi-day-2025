# 📸 BSI Photo Booth Strip

## Deskripsi Proyek

Proyek ini adalah aplikasi **Web Photo Booth** sederhana yang memungkinkan pengguna mengambil serangkaian **tiga foto** secara berurutan setelah hitungan mundur (*countdown*). Hasil jepretan kemudian digabungkan secara otomatis ke dalam format *photostrip* digital yang dilengkapi *frame* khusus BSI dan siap diunduh.

Aplikasi ini dibangun murni menggunakan teknologi *frontend* (**HTML**, **CSS**, **JavaScript**) dan memanfaatkan fitur **WebRTC** (`getUserMedia`) untuk mengakses kamera perangkat.

---

## ✨ Fitur Utama

* **Akses Kamera:** Menggunakan `navigator.mediaDevices.getUserMedia` untuk menampilkan *live feed* kamera.
* **Pengambilan Foto Otomatis Beruntun:** Otomatis mengambil 3 foto dengan jeda waktu yang dipicu oleh hitungan mundur (3 detik).
* **Efek Jepretan Visual:** Dilengkapi dengan efek visual **kilatan *flash*** (layar putih singkat) saat momen pengambilan foto, memberikan umpan balik visual yang realistis.
* **Mirroring:** Gambar yang diambil otomatis di-*mirror* secara horizontal agar sesuai dengan ekspektasi *selfie*.
* **Final Output:** Menggabungkan 3 foto ke dalam template *photostrip* digital (menggunakan `<canvas>`).
* **Fungsi Unduh:** Tombol aktif setelah 3 foto selesai untuk mengunduh hasil akhir (format **PNG**).
* **Responsive Design:** Tampilan dioptimalkan untuk perangkat seluler dan desktop.

---

## 💻 Teknologi yang Digunakan

| Teknologi | Tujuan |
| :--- | :--- |
| **HTML5** | Struktur dasar, elemen Video & Canvas. |
| **CSS3** | Styling modern, animasi (`@keyframes flash`), dan layout responsif. |
| **JavaScript (ES6+)** | Logika kamera (`getUserMedia`), *countdown*, *canvas manipulation* (menggambar foto dan *frame*), dan alur kontrol aplikasi. |

---

## 🚀 Cara Menjalankan Proyek

Karena proyek ini hanya berisi *frontend* (HTML, CSS, JS), Anda dapat menjalankannya langsung di *browser* modern.

### Menjalankan Secara Lokal

Anda dapat membuka file `index.html` langsung di *browser* Anda:

1.  Arahkan ke folder proyek Anda.
2.  Klik kanan pada `index.html`.
3.  Pilih **Open with** > **[Browser Pilihan Anda (Chrome/Firefox/Edge)]**.

> **⚠️ Catatan Penting:** Untuk mengakses kamera (`getUserMedia`), *browser* modern biasanya memerlukan file diakses melalui protokol `http://` atau `https://` (bukan `file:///`). Jika kamera gagal terdeteksi, solusinya adalah menjalankan proyek menggunakan **web server lokal** (misalnya menggunakan ekstensi **Live Server** di VS Code).

---

## 📝 Kontrol Aplikasi

| Aksi | Tombol | Fungsi |
| :--- | :--- | :--- |
| **Memulai Sesi** | "Take (0/3)" | Memulai proses *countdown* dan seri pengambilan 3 foto secara otomatis. |
| **Download Hasil** | "Download" | Aktif setelah 3 foto berhasil diambil. Mengunduh strip foto akhir (PNG). |
| **Mengulang Sesi** | "Reset / Ulangi" | Muncul setelah 3 foto selesai. Menghapus buffer foto dan mengembalikan aplikasi ke mode siap jepret. |

---

## ⚙️ Konfigurasi (script.js)

Anda dapat menyesuaikan beberapa parameter kunci di bagian awal file `script.js`:

```javascript
// ...
const MAX_PHOTOS = 3;         // Jumlah foto yang akan diambil dalam satu sesi.
const COUNTDOWN_SECONDS = 3;  // Durasi hitungan mundur sebelum setiap foto (detik).
const FRAME_URL = 'photo-strip.webp'; // Path frame/twibbon
// ...
```