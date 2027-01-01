/* Semua isi portofolio ada di sini. */
window.PORTFOLIO_DATA = {
  "profile": {
    "wordmark": "Muhammad Aidil",
    "role": "Pengembang Android & Web",
    "location": "Aceh Barat, Indonesia",
    "summary": "Saya Muhammad Aidil, membuat aplikasi Android dan halaman web. Proyek utama saya TabungKu, aplikasi pencatat tabungan yang bisa dipakai offline.",
    "availability": "Terbuka untuk proyek",
    "focus": "Kotlin, Jetpack Compose, HTML & CSS",
    "socials": [
      {
        "label": "GitHub",
        "url": "https://github.com/muhhmadaidill-dev",
        "placeholder": ""
      },
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/muhammad-aidil-30b094454",
        "placeholder": ""
      }
    ]
  },
  "projects": [
    {
      "id": "proyek-1",
      "index": "01",
      "title": "TabungKu",
      "category": "android",
      "categoryLabel": "Android",
      "year": "2026",
      "role": "Pembuat aplikasi",
      "client": "Proyek pribadi",
      "image": "assets/tabungku.jpg",
      "imageWidth": 1200,
      "imageHeight": 750,
      "imageAlt": "Tiga layar aplikasi TabungKu: Target, Beranda, dan Riwayat.",
      "summary": "Aplikasi pencatat tabungan pribadi yang bisa dipakai offline, lengkap dengan target tabungan dan scan struk.",
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "SQLite",
        "ML Kit"
      ],
      "problem": "Saya ingin punya catatan tabungan yang sederhana: target terlihat jelas, bisa dipakai tanpa internet, dan tidak perlu menyambungkan rekening bank. Dari situ TabungKu dibuat.",
      "approach": "Tantangannya, fitur terus bertambah sementara aplikasi harus tetap ringan dan rapi. Data disimpan lokal di SQLite, tata letaknya dirombak agar lebih modern, dan total struk dibaca dengan ML Kit lalu diperiksa dulu sebelum disimpan. Pelajarannya: fitur banyak tidak ada gunanya kalau sulit dipakai.",
      "deliverables": [
        "Multi-dompet dan multi-target tabungan",
        "Grafik, anggaran bulanan, ekspor CSV dan PDF",
        "Kunci PIN dan biometrik",
        "Widget layar utama dan pengingat"
      ],
      "repoUrl": "https://github.com/muhhmadaidill-dev/TabungKuAndroid",
      "liveUrl": "https://github.com/muhhmadaidill-dev/TabungKuAndroid/releases/latest/download/TabungKu.apk"
    },
    {
      "id": "proyek-2",
      "index": "02",
      "title": "Situs TabungKu",
      "category": "web",
      "categoryLabel": "Web",
      "year": "2026",
      "role": "Pembuat situs",
      "client": "Proyek pribadi",
      "image": "assets/situs.jpg",
      "imageWidth": 1200,
      "imageHeight": 750,
      "imageAlt": "Tampilan halaman web TabungKu.",
      "summary": "Halaman web untuk memperkenalkan aplikasi TabungKu.",
      "stack": [
        "HTML",
        "CSS",
        "GitHub Pages"
      ],
      "problem": "Calon pengguna perlu tempat untuk melihat isi aplikasi sebelum mengunduhnya.",
      "approach": "Halaman statis berisi penjelasan dan tangkapan layar aplikasi.",
      "deliverables": [
        "Halaman pengenalan aplikasi",
        "Tangkapan layar aplikasi",
        "Video iklan"
      ],
      "repoUrl": "https://github.com/muhhmadaidill-dev/TabungKu.Web",
      "liveUrl": "https://muhhmadaidill-dev.github.io/TabungKu.Web/"
    },
    {
      "id": "proyek-3",
      "index": "03",
      "title": "Portofolio ini",
      "category": "web",
      "categoryLabel": "Web",
      "year": "2026",
      "role": "Pembuat situs",
      "client": "Proyek pribadi",
      "image": "assets/portofolio.jpg",
      "imageWidth": 1200,
      "imageHeight": 750,
      "imageAlt": "Tampilan halaman portofolio.",
      "summary": "Situs portofolio dua bahasa dengan mode gelap, dibuat tanpa framework.",
      "stack": ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      "problem": "Saya perlu satu tempat untuk menunjukkan proyek saya, yang nyaman dibuka di HP.",
      "approach": "Halaman statis yang dirancang untuk layar HP dulu, lalu diterbitkan lewat GitHub Pages.",
      "deliverables": ["Bahasa Indonesia dan Inggris", "Mode terang dan gelap", "Galeri gambar yang bisa digeser"],
      "repoUrl": "https://github.com/muhhmadaidill-dev/Portofolio-Web",
      "liveUrl": "https://muhhmadaidill-dev.github.io/Portofolio-Web/"
    }
  ],
  "capabilities": [
    {
      "index": "01",
      "title": "Aplikasi Android",
      "description": "Membuat aplikasi Android dengan Kotlin, seperti TabungKu.",
      "deliverables": [
        "Antarmuka dengan Jetpack Compose",
        "Penyimpanan lokal SQLite",
        "Widget, pengingat, dan cadangan data"
      ]
    },
    {
      "index": "02",
      "title": "Halaman web",
      "description": "Membuat halaman statis dan menerbitkannya lewat GitHub Pages.",
      "deliverables": [
        "HTML dan CSS",
        "Tampilan untuk layar HP"
      ]
    },
    {
      "index": "03",
      "title": "Ngoding dari HP",
      "description": "Memakai HP Android sebagai alat kerja.",
      "deliverables": [
        "Editor Acode",
        "Termux"
      ]
    },
    {
      "index": "04",
      "title": "Ingin dipelajari",
      "description": "Hal yang ingin saya pelajari berikutnya.",
      "deliverables": [
        "Keamanan siber"
      ]
    }
  ],
  "experience": [
    {
      "period": "SMA",
      "role": "SMA NEGERI 2 MEULABOH",
      "organization": "MEULABOH, ACEH BARAT",
      "description": ""
    }
  ]
};
