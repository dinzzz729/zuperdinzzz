# zuperdinzzz

Halaman bio pribadi dengan daftar tautan. Situs ini dibuat dengan HTML dan CSS biasa, jadi bisa diedit tanpa framework.

## Cara memakai bio-link

Semua tautan yang tampil di halaman diatur di file index.html, pada bagian nav dengan class links. Untuk mengganti tujuan sebuah tombol:

1. Buka index.html di editor kode.
2. Cari elemen tautan yang ingin diubah, misalnya <a href="https://github.com/dinzzz729">GitHub</a>.
3. Ganti alamat di dalam href dengan alamat tujuan lengkap, termasuk https://. Ubah teks GitHub hanya jika nama tombol juga ingin diganti.
4. Simpan perubahan dan buka index.html di browser untuk memastikan alamatnya benar.

Untuk menambahkan tautan baru, salin satu baris tautan yang sudah ada di dalam daftar, lalu ganti alamat dan teksnya. Hapus atau ubah tautan contoh yang belum digunakan supaya pengunjung tidak diarahkan ke alamat yang keliru. Jangan mengubah nama kelas atau susunan elemen jika hanya ingin mengganti tujuan tautan.

Foto profil menggunakan elemen gambar di index.html dan file gambar di folder utama repositori. Untuk menggantinya, unggah gambar baru ke folder tersebut, lalu sesuaikan nilai src dengan nama file yang tepat. Sesuaikan juga alt agar menjelaskan foto.

## Deploy ke Vercel

Repositori ini adalah situs statis. Tidak perlu framework atau proses build khusus.

### Hubungkan GitHub dan deploy

1. Masuk ke Vercel menggunakan akun GitHub yang memiliki akses ke repositori.
2. Dari dashboard Vercel pilih Add New... lalu Project. Jika proyek sudah pernah dihubungkan, buka proyek yang ada; jika belum, impor repositori dinzzz729/zuperdinzzz.
3. Pastikan Root Directory menunjuk ke folder utama repositori. Pilih preset Other untuk situs HTML statis.
4. Biarkan Build Command dan Output Directory pada pengaturan default untuk situs tanpa proses build. Jika Vercel meminta direktori output, gunakan titik (.) agar index.html dan gambar di folder utama ikut dipublikasikan.
5. Tekan Deploy. Setelah selesai, buka alamat .vercel.app yang ditampilkan Vercel dan periksa halaman serta foto profil.

### Memperbarui situs

Setelah repositori terhubung, perubahan yang masuk ke branch produksi akan memicu deployment produksi baru. Pull request atau branch lain biasanya mendapat deployment pratinjau. Periksa hasil pratinjau sebelum perubahan digabungkan ke branch produksi.

### Menggunakan domain sendiri (opsional)

Di proyek Vercel, buka Settings > Domains, masukkan domain, lalu ikuti instruksi DNS yang ditampilkan Vercel pada penyedia domain. Setelah status domain aktif, buka domain tersebut untuk memastikan halaman tampil.

Untuk langkah resmi, lihat [panduan Git Vercel](https://vercel.com/docs/git) dan [panduan menambahkan domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## Repositori

- GitHub: https://github.com/dinzzz729
- Kode sumber: https://github.com/dinzzz729/zuperdinzzz
