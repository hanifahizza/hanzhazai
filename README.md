# Portfolio Hanzhazai

Website statis HTML, CSS, dan JavaScript tanpa proses build atau dependency package manager. Buka `index.html` langsung atau sajikan folder project melalui static web server. Font, ikon, dan animasi GSAP memakai CDN.

## Aset

- CV: `assets/documents/CV_Nur_Hanifah_Izzati.pdf` (tambahkan file ini sebelum deploy agar tombol unduh CV berfungsi).
- Foto profil: `assets/images/profile/profil.jpeg` (sudah dikonfigurasi di `js/data/content.js`).
- Logo pendidikan dan bendera: `assets/images/education/` dan `assets/images/flags/`.
- Galeri foto: tambahkan `galeri1.jpg` sampai `galeri8.jpg` langsung ke `assets/images/`; path-nya sudah terhubung di section Gallery.
- Nama dan lokasi dua gambar untuk masing-masing proyek sudah disiapkan di `js/data/projects.js`; tambahkan file dengan nama yang tercantum di `assets/images/projects/README.md`.
- Gambar sertifikat juga sudah dikonfigurasi di `js/data/content.js`; tambahkan file sesuai nama di `assets/images/certificates/README.md`.

## Deploy ke Vercel

Project ini tidak memerlukan `vercel.json`, build command, framework preset, atau dependency install.

1. Push folder project ini ke repository GitHub publik bernama `hanzhazai`.
2. Di Vercel, pilih **Add New → Project**, lalu import repository tersebut.
3. Pilih **Other** jika diminta framework preset. Gunakan root directory project dan biarkan Build Command, Output Directory, serta Install Command kosong/default; Vercel akan menyajikan `index.html` dan aset statis langsung.
4. Deploy menggunakan paket **Hobby** untuk portfolio pribadi non-komersial.
5. Setelah deploy, periksa domain `hanzhazai.vercel.app`. Jika domain tersebut sudah dipakai project lain, pilih domain Vercel yang tersedia.

Jangan commit `.env`, kredensial, private key, atau file rahasia. `.gitignore` mengecualikan berkas sensitif umum dan folder Vercel lokal.
