# Personal Page Link-In-Bio

Halaman bio-link pribadi menggunakan HTML, CSS, dan JavaScript murni. Daftar tautan sosial dan foto profil disimpan terpisah agar mudah diperbarui.

## Struktur folder

```text
zuperdinzzz/
├── assets/
│   └── profile/
│       └── profile.jpg       # Foto profil website
├── css/
│   └── style.css             # Semua gaya dan tampilan
├── data/
│   └── links.js              # DAFTAR LINK: edit file ini
├── html/
│   └── index.html            # Struktur halaman utama
├── js/
│   └── app.js                # Menampilkan data link ke halaman
├── index.html                # Pengarah ke halaman /html/
└── README.md                 # Panduan proyek
```

## Mengedit daftar link

Semua tautan berada di **`data/links.js`**. Jika hanya ingin mengganti atau menambah tautan sosial, cukup edit file ini. Tidak perlu mengubah HTML, CSS, atau JavaScript.

Contoh satu item:

```js
{
  title: "YouTube",
  url: "https://www.youtube.com/@username",
  subtitle: "@username · YouTube",
  icon: "YT"
}
```

Properti:
- `title`: nama layanan yang tampil.
- `url`: alamat tujuan lengkap dengan `https://`.
- `subtitle`: keterangan kecil di bawah judul.
- `icon`: teks pendek untuk kotak ikon, misalnya `YT`, `TT`, `IG`, atau `DC`.

### Mengubah link

1. Buka repository GitHub.
2. Masuk ke folder **data** dan buka **links.js**.
3. Klik ikon pensil (**Edit this file**).
4. Ubah nilai pada item yang diinginkan.
5. Klik **Commit changes**.

### Menambah link

1. Salin satu objek di dalam array `links`.
2. Tempel di bawahnya dan beri koma di antara objek.
3. Ubah `title`, `url`, `subtitle`, dan `icon`.
4. Simpan dengan **Commit changes**.

### Menghapus link

Hapus seluruh objek link yang tidak diperlukan. Pastikan koma antarobjek tetap benar, lalu commit perubahan.

## Mengganti foto profil

Foto profil khusus disimpan di **`assets/profile/profile.jpg`**.

1. Siapkan foto baru dengan format JPG.
2. Buka folder **assets/profile/** di repository.
3. Pilih file **profile.jpg** lalu klik ikon pensil atau unggah file pengganti dengan nama yang sama.
4. Commit perubahan.

**Penting:** pertahankan nama file `profile.jpg` dan lokasinya agar foto otomatis tampil. Jika ingin menggunakan nama atau format lain, ubah juga atribut `src` pada `html/index.html`.

## Mengubah desain dan isi halaman

- **Warna, ukuran, jarak, dan tampilan:** `css/style.css`.
- **Struktur halaman dan teks profil:** `html/index.html`.
- **Cara kartu tautan dibuat:** `js/app.js`.
- **Isi daftar tautan:** `data/links.js`.
- **Foto profil:** `assets/profile/profile.jpg`.

## Deploy ke Vercel

<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdinzzz729%2Fzuperdinzzz"><img src="https://vercel.com/button" alt="Deploy with Vercel" /></a>

Klik tombol **Deploy with Vercel** untuk mengimpor repository ini ke akun Vercel.

Pengaturan proyek:
1. Hubungkan akun GitHub jika diminta dan pilih `dinzzz729/zuperdinzzz`.
2. **Framework Preset:** Other.
3. **Root Directory:** `./` (folder utama).
4. **Build Command:** kosongkan / None.
5. **Output Directory:** `.` (titik).
6. Klik **Deploy**.

Website ini statis dan tidak memerlukan framework atau build command. File `index.html` di root mengarahkan pengunjung ke halaman utama di `/html/`.

### Deployment otomatis

Setelah repository terhubung ke Vercel, setiap commit atau merge ke branch produksi (biasanya `main`) akan memicu deployment baru. Perubahan dari pull request atau branch lain dapat menghasilkan Preview Deployment.

## Tautan proyek

- Repository: https://github.com/dinzzz729/zuperdinzzz
- Profil GitHub: https://github.com/dinzzz729
- Vercel: https://vercel.com/
