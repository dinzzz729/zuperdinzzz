# zuperdinzzz

Halaman bio-link pribadi dengan HTML, CSS, dan JavaScript murni. Daftar tautan sosial dipisahkan ke satu file agar mudah diperbarui tanpa mengubah desain halaman.

## Struktur folder

```text
zuperdinzzz/
├── assets/                 # Gambar, foto profil, dan aset statis
│   └── fe7bcbd3697ab9ba.jpg
├── css/
│   └── style.css           # Semua gaya dan tampilan
├── data/
│   └── links.js            # DAFTAR LINK: edit file ini saja
├── html/
│   └── index.html          # Struktur halaman utama
├── js/
│   └── app.js              # Membaca data link dan membuat kartu
├── index.html              # Pengarah ke halaman /html/
└── README.md               # Panduan proyek
```

## Cara mengedit daftar link

Semua tautan berada di **`data/links.js`**. Tidak perlu mengubah HTML atau CSS untuk mengganti link.

Contoh format:

```js
export const links = [
  {
    title: "YouTube",
    url: "https://www.youtube.com/@username",
    subtitle: "@username · YouTube",
    icon: "YT"
  }
];
```

Setiap objek memiliki empat properti:

- `title`: nama yang tampil pada kartu.
- `url`: alamat tujuan lengkap, sertakan `https://`.
- `subtitle`: keterangan kecil di bawah nama.
- `icon`: teks singkat untuk ikon, misalnya `YT`, `TT`, `IG`, atau `DC`.

### Mengubah link yang sudah ada

1. Buka repository ini di GitHub.
2. Masuk ke folder **data**, lalu buka **links.js**.
3. Klik ikon pensil (**Edit this file**).
4. Ubah nilai `url`, `title`, `subtitle`, atau `icon` pada link yang ingin diperbarui.
5. Klik **Commit changes**. Deployment Vercel akan berjalan otomatis setelah perubahan masuk ke branch produksi.

### Menambah link baru

1. Salin satu objek link yang sudah ada di dalam array `links`.
2. Tempel sebagai objek baru, pisahkan antarobjek dengan koma.
3. Ganti judul, URL, deskripsi, dan ikon.
4. Simpan dengan **Commit changes**.

Contoh menambahkan Discord:

```js
{ title: "Discord", url: "https://dsc.gg/namakamu", subtitle: "Gabung komunitas Discord", icon: "DC" },
```

### Menghapus link

Hapus seluruh objek link yang tidak ingin ditampilkan, termasuk koma pemisah yang tidak diperlukan. Simpan perubahan.

## Mengubah bagian lain

- **Tampilan/desain:** edit `css/style.css`.
- **Struktur dan teks halaman:** edit `html/index.html`.
- **Logika pembuatan kartu link:** edit `js/app.js`.
- **Foto profil:** ganti file gambar di folder utama (atau pindahkan ke `assets/` dan sesuaikan path pada `html/index.html`).

## Deploy ke Vercel

<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdinzzz729%2Fzuperdinzzz"><img src="https://vercel.com/button" alt="Deploy with Vercel" /></a>

Klik tombol **Deploy with Vercel** di atas untuk mengimpor repository ke akun Vercel.

Pengaturan proyek:

1. Hubungkan akun GitHub jika diminta, lalu pilih repository `dinzzz729/zuperdinzzz`.
2. **Framework Preset:** Other.
3. **Root Directory:** `./` (folder utama repository).
4. **Build Command:** kosongkan / None.
5. **Output Directory:** `.` (titik).
6. Klik **Deploy**.

Situs menggunakan file statis; tidak memerlukan proses build atau framework. File `index.html` di folder utama akan mengarahkan pengunjung ke halaman `/html/`.

### Deployment otomatis

Setelah repository terhubung, setiap commit atau merge ke branch produksi (umumnya `main`) akan memicu deployment baru. Perubahan dari branch atau pull request lain dapat menghasilkan Preview Deployment.

## Tautan proyek

- Repository: https://github.com/dinzzz729/zuperdinzzz
- Profil GitHub: https://github.com/dinzzz729
- Vercel: https://vercel.com/
