# Ruang Elvira — Purple Creative Portfolio

Portofolio statis Elvira Julia Rahmadhany. Tema ungu techno feminin, tampilan gelap/terang, panel navigasi HP, identitas terpisah, animasi, dan 3 demo interaktif.

## Menjalankan
Ekstrak ZIP lalu buka index.html. Tidak membutuhkan npm, proses build, atau database. Untuk mencoba melalui server lokal: `python -m http.server 8000` lalu buka http://localhost:8000.

## Deploy
Upload seluruh isi ZIP dengan index.html di direktori utama website. Mendukung hosting statis seperti GitHub Pages, Netlify, dan Vercel. Untuk Vercel pilih preset Other, tanpa Build Command, dan direktori output `.`. ZIP ini berisi sumber siap deploy; belum dipublikasikan otomatis.

## Foto dan kontak
Edit config.js untuk mengganti imageUrl, imageAlt, objectPosition, email, dan instagram. Foto lama tetap menggunakan URL aslinya. Foto tersebut membutuhkan koneksi internet dan ketersediaan layanan gambar. Agar mandiri, simpan foto di assets/fotoprofil.jpg dan ubah imageUrl menjadi "assets/fotoprofil.jpg". Jika foto tidak tersedia, inisial EJR tampil otomatis. Kolom email dikosongkan karena konfigurasi lama berisi URL foto, bukan email.

## Edit isi
Nama, kelas, absen, kemampuan, sekolah, dan teks proyek ada di index.html. Gaya dasar ada di style.css, tampilan redesign dan aturan responsif ada di redesign.css. Tidak ada halaman/menu Prestasi.

## Interaksi
Menu HP: tombol hamburger, tutup, klik latar, Escape, atau pilih menu. Panel dapat digulir di layar pendek dan fokus keyboard dijaga di dalamnya. Mode terang/gelap disimpan pada perangkat. Tombol penghenti animasi ada di footer; pengaturan reduce motion perangkat dihormati. Demo: permainan pasangan kartu, penyunting teks, dan perhitungan target tabungan. Tidak ada pengiriman data demo ke server.

Font Roboto disertakan beserta lisensinya di assets/fonts.
