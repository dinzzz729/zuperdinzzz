# Zuperdinzzz — Personal Bio Link

Website **link-in-bio pribadi** yang dibuat menggunakan HTML, CSS, dan JavaScript murni. Proyek ini menampilkan tautan media sosial dengan ikon platform, foto profil, dan halaman yang ringan serta mudah dikustomisasi.

## 🔗 Tautan

| Tujuan | Tautan |
|---|---|
| 🌐 Website live | [zuperdinzzz-blue.vercel.app](https://zuperdinzzz-blue.vercel.app) |
| 📦 Repository | [github.com/zuperdinzzz/zuperdinzzz-bio-link](https://github.com/zuperdinzzz/zuperdinzzz-bio-link) |

## 🚀 Deploy ke Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzuperdinzzz%2Fzuperdinzzz-bio-link)

Cara deploy:

1. Klik tombol **Deploy with Vercel** di atas.
2. Login atau hubungkan akun GitHub ke Vercel.
3. Pilih repository **zuperdinzzz-bio-link**.
4. Atur konfigurasi proyek:
   - **Framework Preset:** Other
   - **Root Directory:** `./`
   - **Build Command:** kosongkan (tidak diperlukan)
   - **Output Directory:** `.`
   - **Install Command:** kosongkan (tidak diperlukan)
5. Klik **Deploy** dan tunggu proses selesai.
6. Setelah berhasil, Vercel akan memberikan URL website. Anda juga dapat menghubungkan domain sendiri melalui **Project Settings → Domains**.

### Deployment otomatis

Jika repository sudah terhubung ke Vercel, setiap perubahan yang di-commit ke branch produksi (umumnya `main`) akan memicu deployment baru. Push ke branch lain atau pull request dapat menghasilkan Preview Deployment.

## 🧰 Teknologi

- HTML5
- CSS3
- JavaScript (ES Modules)
- [Simple Icons](https://simpleicons.org/) untuk logo media sosial

Tidak menggunakan framework maupun proses build. Ikon platform dimuat dari CDN Simple Icons, sehingga koneksi internet diperlukan agar logo eksternal dapat tampil.

## 📁 Struktur folder

```text
zuperdinzzz-bio-link/
├── assets/
│   ├── background/
│   │   ├── README.md
│   │   └── background.jpg  ← gambar background
│   └── profile/
│       └── profile.jpg
├── css/
│   └── style.css
├── data/
│   └── links.js
├── html/
│   └── index.html
├── js/
│   └── app.js
├── index.html
└── README.md
```

## ✏️ Mengubah nama, tautan, dan keterangan

Semua kartu tautan dikelola dari satu tempat, yaitu **`data/links.js`**. Tidak perlu mengubah HTML atau JavaScript untuk mengganti nama akun maupun keterangannya.

Contoh satu item tautan:

```js
{
  title: "YouTube",
  url: "https://www.youtube.com/@username",
  subtitle: "Video dan konten terbaru",
  icon: "youtube"
}
```

Properti:
- `title`: teks judul yang tampil pada kartu, misalnya `YouTube` atau `Portofolio`.
- `url`: alamat tujuan. Ganti dengan URL akun atau halaman milik Anda.
- `subtitle`: keterangan kecil di bawah judul. Isi dengan deskripsi singkat sesuai isi akun, bukan harus memakai `@username`.
- `icon`: nama ikon, misalnya `github`, `youtube`, `tiktok`, `instagram`, `discord`, `linux`, atau `globe` untuk tautan umum.

**Contoh mengganti nama dan keterangan:** ubah `title` menjadi `Portofolio` dan `subtitle` menjadi `Kumpulan karya desain dan proyek saya`. Ubah juga `url` ke alamat portofolio yang benar.

**Menambah tautan:** salin satu objek `{ ... }` di dalam array `links`, tempel sebagai item baru, lalu pisahkan setiap item dengan koma. **Menghapus tautan:** hapus seluruh objek item tersebut beserta koma yang sesuai.

Untuk mengedit melalui GitHub: buka folder **`data`** → **`links.js`** → klik ikon pensil (**Edit**) → ubah nilai → **Commit changes**. Perubahan akan tampil setelah deployment selesai.

## 🖼️ Mengganti foto profil

1. Siapkan foto baru berformat JPG.
2. Ganti file **`assets/profile/profile.jpg`** dengan foto baru.
3. Pertahankan nama dan lokasi file agar foto tetap terbaca.
4. Commit perubahan ke GitHub.

Jika ingin memakai nama atau format lain, sesuaikan juga lokasi gambar pada **`html/index.html`**.

## 🎨 Mengubah background halaman

Anda bisa mengganti warna atau gambar background tanpa mengubah HTML maupun JavaScript. Semua pengaturan tampilan ada di **`css/style.css`**.

### Cara paling mudah: ganti warna background

1. Buka repository di GitHub.
2. Masuk ke folder **`css`** → buka **`style.css`**.
3. Klik ikon pensil (**Edit**).
4. Cari bagian paling atas, yaitu blok `:root`.
5. Ubah nilai `--page-background` sesuai warna pilihan.
6. Klik **Commit changes**. Tunggu deployment selesai untuk melihat hasilnya.

Contoh warna:

```css
:root {
  --page-background: #f5f4ee; /* krem terang */
}
```

Anda bisa mengganti kode warna tersebut, misalnya:
- `#ffffff` — putih
- `#000000` — hitam
- `#f5f4ee` — krem
- `#eaf2ff` — biru sangat muda
- `#f1eaff` — ungu sangat muda

### Menggunakan gambar sebagai background

Folder khusus background sudah tersedia di **`assets/background/`**. Anda hanya perlu mengunggah gambar ke folder tersebut.

1. Siapkan gambar landscape (disarankan JPG/JPEG).
2. Buka folder **`assets/background/`** di repository GitHub.
3. Klik **Add file → Upload files**, lalu unggah gambar.
4. Pastikan nama file tepat **`background.jpg`**.
5. Klik **Commit changes** dan tunggu deployment selesai.

Website sudah diarahkan untuk membaca gambar dari **`assets/background/background.jpg`** secara otomatis. Anda tidak perlu mengubah HTML atau JavaScript maupun mengedit path CSS setiap kali mengganti gambar.

**Ingin memakai nama file lain?** Edit properti `background-image` pada aturan `body` di **`css/style.css`**, lalu sesuaikan path-nya.

**Jika ingin kembali ke background warna polos:** hapus atau komentari properti `background-image` pada aturan `body`. Warna cadangan tetap diatur melalui `--page-background` pada blok `:root`.

### Warna lain yang bisa disesuaikan

Pada blok `:root` di **`css/style.css`**, tersedia variabel:
- `--page-background`: warna latar seluruh halaman.
- `--ink`: warna teks utama.
- `--muted`: teks sekunder.
- `--line`: garis dan border.
- `--card`: warna kartu tautan.
- `--accent` dan `--accent-dark`: warna aksen.

Ubah satu nilai pada satu waktu agar hasilnya mudah diperiksa. Jangan menghapus tanda titik koma (`;`) di akhir deklarasi CSS.

## 🌗 Tombol mode dark & light

Tombol pergantian tema tersedia di bagian kanan atas halaman, di samping label **Personal page** (pada layar kecil, tombol ikon tetap tampil). Klik tombol untuk berpindah antara **Dark mode** dan **Light mode**. Ikon bulan/matahari ikut berubah dengan animasi singkat.

- Tema pilihan disimpan di browser menggunakan `localStorage`, sehingga tetap digunakan saat halaman dibuka kembali.
- Saat belum ada pilihan tersimpan, tema mengikuti pengaturan tampilan perangkat.
- Pengaturan warna kedua tema berada di **`:root`** dan **`:root[data-theme="dark"]`** pada `css/style.css`.
- Logika tombol, ikon, dan penyimpanan tema berada di `js/app.js`; posisi tombol berada di `html/index.html`.

## © Tahun otomatis di footer

Tahun pada footer diisi otomatis oleh JavaScript menggunakan `new Date().getFullYear()`. Jadi, tahun akan berganti sendiri setiap memasuki tahun baru tanpa perlu mengedit file setiap tahun. Teks footer dapat diubah di **`html/index.html`**.

## 🎨 Kustomisasi tampilan

| File | Fungsi |
|---|---|
| `css/style.css` | Background, warna, font, ukuran, jarak, dan desain |
| `html/index.html` | Struktur halaman dan teks profil |
| `js/app.js` | Logika untuk menampilkan kartu tautan dan ikon |
| `data/links.js` | Data tautan media sosial |
| `assets/profile/profile.jpg` | Foto profil |\n| `assets/background/background.jpg` | Gambar background halaman (unggah sendiri) |\n| `assets/background/README.md` | Petunjuk folder background |

## 💻 Menjalankan secara lokal

1. Clone repository:
   ```bash
   git clone https://github.com/zuperdinzzz/zuperdinzzz-bio-link.git
   ```
2. Masuk ke folder proyek:
   ```bash
   cd zuperdinzzz-bio-link
   ```
3. Jalankan menggunakan ekstensi Live Server di VS Code atau server lokal statis. Karena JavaScript menggunakan ES Modules, buka melalui server lokal, bukan langsung dengan protokol `file://`.

## 📄 Lisensi

Proyek ini dilisensikan di bawah **GNU General Public License v2.0 (GPL-2.0)**. Ketentuan lengkap dapat dibaca pada file [`LICENSE`](./LICENSE) atau [GNU GPL v2.0](https://www.gnu.org/licenses/old-licenses/gpl-2.0.html).

Dengan menggunakan, memodifikasi, atau mendistribusikan proyek ini, pastikan Anda mematuhi ketentuan GPL-2.0. Lisensi aset dan layanan pihak ketiga tetap mengikuti ketentuan masing-masing.
