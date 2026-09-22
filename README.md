# Ruang Elvira — Portofolio Lengkap

Portofolio lengkap bertema techno modern feminin, ungu, dengan pilihan gelap/terang, animasi orbit dan kartu mengambang. HTML, CSS, JavaScript; tanpa dependensi npm atau CDN.

Paket ini sudah mencakup seluruh pembaruan struktur, teks, label, tiga proyek, font Roboto lokal, dan foto profil melalui link. Tidak perlu memasang ZIP pembaruan lain.

## Data
- Nama: Elvira Julia Rahmadhany
- Kelas: X RPL 3 · Absen: 11
- SD: MI Hidayatu Abidin
- SMP: MTs Darusslam (ejaan mengikuti formulir)
- SMK: SMK Krian 1
- HTML & CSS 80%, JavaScript 70%, Python 70%, Java 75% (penilaian diri sesuai formulir).

## Tiga proyek baru
1. **Pasangan Piksel**: game delapan kartu/empat pasangan dengan pengacakan, penghitung langkah, status selesai, dan main ulang.
2. **Bengkel Kata**: hitung kata dan karakter (termasuk spasi), ubah huruf besar/kecil, rapikan spasi, salin, dan kosongkan. Teks tidak dikirim ke server. Jika salin otomatis tidak tersedia, teks dipilih untuk salin manual.
3. **Peta Impian**: simulasi target tabungan dengan jumlah awal dan setoran mingguan. Hasil dibulatkan ke minggu penuh. Tidak memperhitungkan bunga/biaya. Bukan produk keuangan; hanya demo logika hitung.

Ketiganya adalah contoh proyek interaktif yang dibuat untuk paket ini, bukan klaim karya atau prestasi terdahulu Elvira. Data demo tidak disimpan setelah dialog ditutup. Ganti kartu dengan karya asli jika tersedia.

## Menjalankan
Buka index.html langsung pada browser modern. Untuk server lokal, jalankan `python3 -m http.server 8000` di folder ini lalu buka http://localhost:8000.

## GitHub dan Vercel
1. Ekstrak ZIP dan upload **seluruh isinya** ke akar repository GitHub. index.html harus berada langsung di akar repo, bukan di dalam ZIP atau subfolder tambahan.
2. Import repository sebagai project Vercel.
3. Framework Preset: **Other**. Root Directory: akar repo.
4. Build Command: `node scripts/build-prestasi.mjs`. Output Directory: `dist`. Konfigurasi sudah tercantum di vercel.json.
5. Deploy. Tidak memerlukan environment variables atau npm install. Build memakai Node.js 18 atau lebih baru tanpa paket tambahan.

Paket belum dipublikasikan ke akun GitHub/Vercel pengguna. Setelah deployment berhasil, Vercel memberi alamat project. Jika memasang ke project lama, periksa override Build Command/Output Directory agar sesuai.

## Foto profil melalui config.js

Edit pengaturan berikut:

```js
window.PORTFOLIO_PROFILE = {
  imageUrl: "https://domain-kamu.com/foto-elvira.jpg",
  imageAlt: "Potret Elvira Julia Rahmadhany",
  objectPosition: "center top"
};
```

Alamat di atas hanya contoh; ganti dengan link gambar asli yang dapat dibuka publik. Gunakan URL langsung ke gambar, bukan halaman album, pratinjau Drive, atau halaman login. HTTPS disarankan. Tidak perlu menaruh foto di ZIP jika memakai URL. Gambar eksternal memerlukan internet dan izin tampil dari penyedia gambarnya.

Path lokal seperti `assets/foto-elvira.jpg` juga didukung. Jika imageUrl kosong/tidak valid/gagal dimuat, situs mencoba `assets/fotoprofil.png`, lalu `.jpg`, lalu `.jpeg`. Jika semuanya gagal, inisial EJR tetap tampil. imageAlt untuk deskripsi foto; objectPosition untuk posisi potongan gambar (misalnya center atau center top).

## Halaman Prestasi
Tombol **Buka ruang pencapaian** terletak sesudah ketiga proyek. Halaman prestasi memakai tema yang sama dan gambar dapat diperbesar.

Masukkan gambar ke **asset** (tanpa s), dengan nama:
- prestasi1.png
- prestasi2.jpg
- prestasi3.jpeg
- dan seterusnya, satu gambar per nomor.

Saat build Vercel, daftar gambar diperbarui otomatis, diurutkan numerik, tanpa batas nomor tetap. Nomor boleh melompat. Commit foto ke GitHub untuk deploy pembaruan.

Saat membuka HTML langsung atau hosting tanpa build, nomor harus berurutan dari 1; pencarian berhenti pada nomor kosong pertama. Untuk memakai nomor melompat secara lokal, jalankan `node scripts/build-prestasi.mjs`, lalu buka `dist/prestasi.html`.

Folder **assets** untuk profil/favicon; **asset** untuk prestasi. Keduanya berbeda.

## Kontak
Isi email dan username Instagram (tanpa @) di config.js. Nilai kosong menampilkan “Segera dilengkapi”; tidak ada kontak fiktif atau formulir pengiriman palsu.

## Animasi dan aksesibilitas
- Mode gelap/terang tersimpan di browser; dibagikan antarhalaman pada origin hosting yang sama.
- Tombol Hentikan gerakan berada di footer dan menyimpan preferensi.
- Pengaturan reduced motion perangkat dihormati. Animasi dijeda saat tab tidak aktif.
- Menu mobile, fokus keyboard, dialog yang dapat ditutup dengan Escape, serta layout responsif.
- Semua font dan ikon lokal; tidak membutuhkan internet untuk konten utama.

## Struktur
index.html, prestasi.html, style.css, common.js, experience.js, script.js, prestasi.js, prestasi-data.js, config.js, vercel.json, scripts/build-prestasi.mjs, assets/, asset/.

## Pemeriksaan
Build berhasil; sintaks JavaScript, identitas, angka kemampuan, tautan dan aset lokal diperiksa. Logika game (pasangan, penguncian sementara, hasil), pengolah teks (transformasi, hitung, salin), dan simulasi tabungan (validasi, target tercapai, reset) lolos simulasi DOM. Tampilan browser dan deployment Vercel langsung belum diuji.

## Susunan baru: Ruang Elvira
Pembuka nama + kartu profil → Meja Eksperimen (tiga baris kartu horizontal di desktop) → Toolkit Belajar → Catatan Diri → Jalur Belajar → Pintu Percakapan. Halaman terpisah: Ruang Pencapaian.

Teks promosi, judul, navigasi, CTA, nama demo, tombol, dan label galeri diperbarui. Identitas, sekolah, persentase kemampuan, serta fungsi ketiga proyek tetap sesuai data asli.

## Font yang digunakan
Roboto Light untuk judul, Regular untuk isi, Bold untuk penekanan, dan Italic bila diperlukan. Berkas font tersedia di assets/fonts, termasuk lisensi dan pemberitahuan hak cipta. Font bekerja tanpa Google Fonts.

## Mulai cepat
1. Ekstrak ZIP ini ke folder baru.
2. Isi link foto, email, dan Instagram di config.js jika ingin ditampilkan.
3. Masukkan foto prestasi ke asset jika tersedia.
4. Buka index.html, atau upload semua isi folder ke GitHub dan ikuti pengaturan Vercel di atas.

Jika sebelumnya mengisi foto atau kontak sendiri, salin data tersebut ke paket lengkap ini. Paket hanya memuat data yang pernah diberikan dalam percakapan; foto, email, dan Instagram pribadi belum diberikan.

Paket menyertakan seluruh kode sumber dan aset yang diperlukan. Folder dist dibuat otomatis saat build, sehingga tidak disertakan sebagai duplikasi file sumber. Tidak ada file ZIP pembaruan atau file pengujian sementara di dalam paket.
