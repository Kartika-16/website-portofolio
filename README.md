# Amalia Kartika — Portfolio Website

Portofolio pribadi dengan nuansa futuristik dari desain awal dan isi personal Amalia Kartika. Website ini dibuat menggunakan HTML, CSS, dan JavaScript murni. Tidak membutuhkan Node.js, npm, framework, atau proses build.

## Menjalankan di VS Code

1. Ekstrak file ZIP.
2. Buka Visual Studio Code.
3. Pilih **File → Open Folder**, lalu pilih folder `amalia-kartika-portfolio-merged`.
4. Buka `index.html`.
5. Klik kanan dan pilih **Open with Live Server**. Jika Live Server belum tersedia, pasang ekstensi yang direkomendasikan VS Code.
6. Alternatif: klik dua kali `index.html` untuk membukanya langsung di browser.

## Struktur folder

```text
amalia-kartika-portfolio-merged/
├── index.html
├── README.md
├── .vscode/
│   └── extensions.json
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── main.js
    │   └── portfolio-data.js
    ├── images/
    └── docs/
```

## Konten yang tersedia

- Perkenalan / hero section.
- Tentang saya dan ringkasan pendidikan.
- Project MySRE UI/UX Redesign.
- Project antarmuka Analisis Komparatif Otomatis.
- Pengalaman MBKM di BRIN / Research Group HCI-V · PRSDI.
- Pengalaman organisasi DEMA Fakultas Sains, Seminar Mental Health, dan FESTOLOGY DEMA.
- Area sertifikat.
- Skill dan tools.
- Kontak dan tautan sosial.

## Fitur interaktif

- Mode malam dan mode siang; pilihan tema disimpan di browser.
- Langit animasi dengan bintang berkelip dan meteor / bintang jatuh.
- Ambient glow, grid futuristik, orbit dan objek 3D semu berbasis CSS.
- Efek mengetik bergantian untuk beberapa role.
- Cursor khusus dengan ring, jejak sparkle, dan efek ledakan kecil saat klik (desktop dengan pointer presisi).
- Animasi reveal saat scroll, ticker bergerak, filter proyek, navigasi mobile, indikator progres scroll, dan tombol kembali ke atas.
- Pengaturan `prefers-reduced-motion` dihormati untuk pengguna yang mengurangi animasi di perangkatnya.

## Foto profil

Foto Amalia sudah dipasang pada bagian hero/beranda. File fotonya berada di `assets/images/amalia-kartika.webp`. Untuk menggantinya, gunakan nama file yang sama atau sesuaikan nilai `src` pada elemen `.hero-portrait` di `index.html`. Format WebP transparan disarankan agar foto tetap menyatu dengan latar mode siang dan malam.

## Mengubah data pribadi

Semua konten dinamis dikelola melalui `assets/js/portfolio-data.js`.

### Email dan media sosial

Isi `profile.email` dengan email yang benar. Tambahkan URL akun aktif pada array `socials`, misalnya:

```js
socials: [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/username" },
  { label: "GitHub", url: "https://github.com/username" }
]
```

Ganti `username` dengan nama akun yang sebenarnya.

### Menambahkan sertifikat

1. Simpan gambar sertifikat ke `assets/images/`.
2. Tambahkan atau ganti objek pada array `certificates` di `portfolio-data.js`:

```js
{
  title: "Nama Sertifikat",
  issuer: "Nama penyelenggara",
  year: "2026",
  image: "assets/images/sertifikat-uiux.jpg",
  link: ""
}
```

### Mengubah project, pengalaman, dan skill

Edit array `projects`, `experience`, `organizations`, dan `skills` pada file data yang sama. Bila memiliki tautan project, masukkan URL lengkap yang benar pada properti `link`.

## Catatan keakuratan isi

- Informasi akademik, BRIN/MySRE, dan organisasi disusun dari informasi yang telah diberikan dalam percakapan.
- Sertifikat asli, email, dan akun sosial belum diberikan, sehingga bagian tersebut masih berupa placeholder.
- Visual project merupakan mockup dekoratif berbasis CSS, bukan screenshot dari website MySRE.
- Keterampilan yang ditampilkan merupakan daftar area/tool yang pernah disebutkan; sesuaikan lagi dengan kemampuan dan pengalaman yang benar-benar ingin dicantumkan.
- Google Fonts memerlukan koneksi internet. Tanpa internet, website akan memakai font cadangan.
## Sertifikat

Sembilan sertifikat disimpan dalam dua lokasi:
- `assets/certificates/` berisi PDF asli yang dibuka saat kartu sertifikat dipilih.
- `assets/images/certificates/` berisi gambar pratinjau halaman pertama setiap sertifikat.

Untuk menambahkan sertifikat lain, simpan PDF dan pratinjaunya pada folder tersebut, lalu tambahkan datanya pada bagian `certificates` di `assets/js/portfolio-data.js`.
