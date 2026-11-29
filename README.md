# KARYA FEST 2026 — Portal Pameran Karya Mahasiswa

## Identitas Mahasiswa
- **Nama:** I Komang Alit Mahendra Dinata
- **NIM:** 250040031
- **Kelas:** CA254

## Deskripsi Proyek
KARYA FEST 2026 adalah proyek website front-end statis untuk portal informasi dan pendaftaran pengunjung pada pameran karya mahasiswa. Website menyediakan informasi acara, jadwal, lokasi, galeri karya, pendaftaran pengunjung, login simulasi, dan dashboard peserta.

Proyek ini dibuat untuk memenuhi Tugas 1 menggunakan HTML, CSS, dan JavaScript native. Sesuai variasi topik NIM **250040031**, website menerapkan fitur khusus **Pameran Karya Mahasiswa**: pengunjung dapat memilih kategori karya dan menyaring daftar karya berdasarkan kategori.

## Daftar Fitur
1. Beranda dan informasi KARYA FEST 2026.
2. Informasi tanggal, jam, dan lokasi acara.
3. Galeri karya dengan kategori Desain Grafis, Fotografi, Seni Rupa, dan Teknologi.
4. Filter galeri berdasarkan kategori karya.
5. Form pendaftaran dengan validasi nama, email, nomor WhatsApp, kategori minat, tanggal kunjungan, dan password.
6. Penyimpanan akun dan pendaftaran menggunakan `localStorage`.
7. Login simulasi menggunakan `async/await` dan token dummy.
8. Dashboard untuk melihat data pendaftaran peserta.
9. Logout dan pemulihan sesi ketika halaman dimuat ulang.
10. Desain responsif untuk desktop dan perangkat mobile.

## Struktur File
```text
karya-fest-2026/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Cara Menjalankan
1. Unduh atau clone repository ini.
2. Buka folder proyek di Visual Studio Code.
3. Jalankan `index.html` menggunakan browser atau ekstensi Live Server.
4. Pilih kategori pada bagian Galeri Karya untuk mencoba filter.
5. Isi formulir pendaftaran untuk membuat akun peserta.
6. Login menggunakan email dan password yang dibuat.
7. Dashboard menampilkan data pendaftaran akun yang sedang login.

Website juga dapat dibuka langsung melalui GitHub Pages setelah fitur Pages diaktifkan.

## Kredensial Demo
- **Email:** `demo@karyafest.id`
- **Password:** `karyafest123`

Akun demo dibuat otomatis saat website dibuka. Peserta juga dapat membuat akun sendiri melalui formulir pendaftaran.

## URL Publikasi
- **GitHub Repository:** isi dengan URL repository public setelah dibuat.
- **GitHub Pages:** isi dengan URL GitHub Pages setelah publikasi aktif.

## Penjelasan Konsep Web

### 1. Browser, Client, Server, HTTP/HTTPS, DNS, Hosting, dan CORS
Browser adalah aplikasi untuk membuka halaman website. Dalam proyek ini browser bertindak sebagai client yang memuat file HTML, CSS, dan JavaScript dari hosting GitHub Pages. DNS menerjemahkan nama domain menjadi alamat IP agar browser dapat menemukan server. HTTP/HTTPS merupakan protokol komunikasi web; GitHub Pages menyediakan akses HTTPS. Hosting adalah tempat file website disimpan agar dapat diakses melalui internet. CORS adalah aturan browser yang mengatur permintaan resource lintas origin. Proyek ini tidak menggunakan backend/API sendiri sehingga tidak memerlukan pengaturan CORS khusus.

### 2. HTML Semantik, Navigasi, dan Multimedia
HTML digunakan untuk menyusun struktur halaman. Elemen semantik seperti `header`, `nav`, `main`, `section`, `article`, `form`, dan `footer` digunakan sesuai fungsinya. Navigasi berupa tautan menuju bagian halaman. Galeri menggunakan gambar sebagai konten multimedia yang relevan dengan pameran.

### 3. Form dan Validasi Sisi Klien
Form pendaftaran menggunakan input teks, email, telepon, password, select, dan checkbox. Atribut seperti `required`, `minlength`, `type="email"`, dan `pattern` membantu validasi browser. JavaScript menambahkan pemeriksaan data dan menampilkan pesan berhasil atau gagal.

### 4. CSS, Box Model, Flexbox, dan Grid
CSS disimpan terpisah pada `style.css`. Box model diterapkan melalui pengaturan `margin`, `padding`, `border`, dan `box-sizing`. Flexbox digunakan untuk navigasi, tombol, dan susunan informasi. CSS Grid digunakan untuk hero, galeri, statistik, dan tata letak formulir. Media query membuat tampilan menyesuaikan ukuran layar.

### 5. JavaScript, DOM, Event Handling, dan ES6
JavaScript menggunakan `const`, `let`, function, arrow function, template literal, `querySelector`, `getElementById`, `classList`, dan `addEventListener`. DOM digunakan untuk memperbarui tampilan berdasarkan interaksi. Event handling digunakan pada filter kategori, form pendaftaran, login, navigasi mobile, dan logout.

### 6. Simulasi Asinkron dengan async/await
Fungsi `simulateLogin()` menggunakan `async/await` dan `Promise` dengan jeda singkat untuk menyimulasikan proses pemeriksaan login. Hasilnya digunakan untuk menampilkan pesan berhasil atau gagal.

### 7. Web Storage
`localStorage` digunakan untuk menyimpan data akun, data pendaftaran, token dummy, dan status sesi sehingga data tetap tersedia ketika halaman dimuat ulang pada browser yang sama. Logout menghapus token dan email sesi.

### 8. Git, GitHub, dan GitHub Pages
Git digunakan untuk mencatat perubahan proyek melalui commit. Repository GitHub dibuat public agar source code dapat diperiksa. GitHub Pages digunakan untuk memublikasikan website statis. Lakukan setidaknya lima commit yang menggambarkan perkembangan, bukan hanya lima commit kosong.

## Catatan Keamanan
Aplikasi ini hanya simulasi pembelajaran front-end. Password disimpan di `localStorage` dalam bentuk teks biasa dan token yang digunakan adalah token dummy. Tidak ada backend, enkripsi password, atau autentikasi aman. Jangan menggunakan password pribadi atau data sensitif. Implementasi ini tidak boleh digunakan untuk aplikasi produksi.

## Saran Riwayat Commit
1. `Initial project structure and semantic HTML`
2. `Add Karya Fest responsive styling`
3. `Add artwork gallery and category filters`
4. `Add registration form validation and localStorage`
5. `Add async demo login and participant dashboard`
6. `Complete README and prepare GitHub Pages`
