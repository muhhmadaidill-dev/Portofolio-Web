/* Galeri yang bisa diperbesar dan versi bahasa Inggris (?lang=en). */
document.addEventListener('DOMContentLoaded', function () {
  var box = document.getElementById('lightbox');
  var big = document.getElementById('lightbox-img');
  document.querySelectorAll('.shot').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!box.showModal) return;
      e.preventDefault();
      big.src = a.getAttribute('href');
      big.alt = a.querySelector('img').alt;
      box.showModal();
    });
  });
  if (box) {
  document.getElementById('lightbox-close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  }

  // Jumlah unduhan APK dari GitHub, disimpan 1 jam di browser agar tidak diambil terus-menerus.
  var line = document.getElementById('downloads');
  var KEY = 'tabungku-unduhan';
  function show(total) {
    if (total > 0) {
      line.textContent = 'TabungKu sudah diunduh ' + total + ' kali.';
      line.hidden = false;
    }
  }
  if (line) {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (err) {}
    if (saved && typeof saved.total === 'number' && Date.now() - saved.time < 3600000) {
      show(saved.total);
    } else if (window.fetch) {
      fetch('https://api.github.com/repos/muhhmadaidill-dev/TabungKuAndroid/releases?per_page=100')
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          return res.json();
        })
        .then(function (list) {
          var total = 0;
          list.forEach(function (rel) {
            rel.assets.forEach(function (a) { if (/\.apk$/i.test(a.name)) total += a.download_count; });
          });
          try { localStorage.setItem(KEY, JSON.stringify({ total: total, time: Date.now() })); } catch (err) {}
          show(total);
        })
        .catch(function () {
          if (saved && typeof saved.total === 'number') show(saved.total);
        });
    }
  }

  // Versi dan ukuran APK dari rilis terbaru.
  var info = document.getElementById('apk-info');
  if (info && window.fetch) {
    fetch('https://api.github.com/repos/muhhmadaidill-dev/TabungKuAndroid/releases/latest')
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then(function (rel) {
        var apk = (rel.assets || []).filter(function (a) { return a.name === 'TabungKu.apk'; })[0];
        if (!apk) return;
        var mb = (apk.size / 1048576).toFixed(1);
        if (!/[?&]lang=en/.test(location.search)) mb = mb.replace('.', ',');
        info.textContent = 'APK ' + rel.tag_name + ' \u00b7 ' + mb + ' MB';
        info.hidden = false;
      })
      .catch(function () {});
  }

  var share = document.getElementById('share-btn');
  var status = document.getElementById('share-status');
  if (share) share.addEventListener('click', function () {
    var url = 'https://muhhmadaidill-dev.github.io/Portofolio-Web/';
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { status.textContent = 'Tautan disalin.'; }, function () { status.textContent = url; });
    } else {
      status.textContent = url;
    }
  });

  var themeBtn = document.getElementById('sub-theme');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('portfolio-theme', next); } catch (err) {}
  });

  if (!/[?&]lang=en/.test(location.search)) return;

  var EN = {
 "Tentang": "About",
 "04 / Kontak": "04 / Contact",
 "Lihat karya": "See my work",
 "Terbuka untuk proyek": "Open to projects",
 "Proses": "Process",
 "Di balik TabungKu": "Behind TabungKu",
 "Mulai sederhana": "Starting simple",
 "Versi awal dibuat 25 Desember 2026, dengan data disimpan di SharedPreferences.": "The first version was built on 25 December 2026, with data stored in SharedPreferences.",
 "Masalah: pindah tab terasa lag": "Problem: laggy tab switching",
 "Animasi latar saya hentikan dan APK dibuat dalam mode Release agar lebih ringan.": "I stopped the background animation and built the APK in Release mode to make it lighter.",
 "Data makin banyak": "Growing data",
 "Penyimpanan dipindah ke SQLite, lalu ditambah multi-dompet dan alokasi otomatis.": "Storage moved to SQLite, then multiple wallets and auto allocation were added.",
 "02 / Tentang": "02 / About",
 "Tentang saya": "About me",
 "Saya Muhammad Aidil dari Aceh Barat. Saya ngoding lewat HP Android, memakai editor Acode dan Termux. TabungKu berawal dari keinginan punya catatan tabungan yang sederhana dan bisa dipakai tanpa internet. Berikutnya, saya ingin belajar keamanan siber.": "I'm Muhammad Aidil from West Aceh. I code on an Android phone using the Acode editor and Termux. TabungKu started from wanting a simple savings record that works without internet. Next, I want to learn cyber security.",
 "03 / Keahlian": "03 / Skills",
 "04 / Pendidikan": "04 / Education",
 "05 / Kontak": "05 / Contact",
 "Portofolio ini": "This portfolio",
 "Situs portofolio dua bahasa dengan mode gelap, dibuat tanpa framework.": "A bilingual portfolio site with dark mode, built without a framework.",
 "Saya perlu satu tempat untuk menunjukkan proyek saya, yang nyaman dibuka di HP.": "I needed one place to show my projects that is comfortable on a phone.",
 "Halaman statis yang dirancang untuk layar HP dulu, lalu diterbitkan lewat GitHub Pages.": "A static page designed for phones first, published with GitHub Pages.",
 "Bahasa Indonesia dan Inggris": "Indonesian and English",
 "Mode terang dan gelap": "Light and dark mode",
 "Galeri gambar yang bisa digeser": "Swipeable image gallery",
 "Tampilan halaman portofolio.": "The portfolio page.",
 "Profil GitHub": "GitHub profile",

 "Riwayat versi, cara memasang & tanya jawab": "Version history, install guide & FAQ",
 "Info TabungKu": "About TabungKu",
 "Kembali ke portofolio": "Back to portfolio",
 "Isi halaman": "On this page",
 "Tema": "Theme",

 "Cara memasang": "How to install",
 "Tanya jawab": "Questions and answers",
 "Kebijakan Privasi TabungKu": "TabungKu Privacy Policy (Indonesian)",
 "Bagikan portofolio": "Share this portfolio",
 "Tautan disalin.": "Link copied.",
 "Tekan tombol Unduh TabungKu dan tunggu sampai selesai. Butuh Android 7.0 atau lebih baru.": "Tap Download TabungKu and wait for it to finish. Android 7.0 or newer is required.",
 "Buka file TabungKu.apk. Kalau Android memperingatkan, izinkan \"Instal aplikasi tidak dikenal\" untuk browser Anda.": "Open TabungKu.apk. If Android warns you, allow \"Install unknown apps\" for your browser.",
 "Tekan Instal, lalu buka TabungKu. Setelah itu izin tadi boleh dimatikan lagi.": "Tap Install, then open TabungKu. You can turn that permission off again afterwards.",
 "Apakah perlu internet?": "Do I need internet?",
 "Tidak untuk mencatat. Aplikasi tidak meminta izin internet. Fitur scan struk memakai Google Play services, yang perlu internet saat pertama kali mengunduh modulnya.": "Not for recording. The app does not request internet permission. Receipt scanning uses Google Play services, which needs internet the first time to download its module.",
 "Datanya disimpan di mana?": "Where is my data stored?",
 "Di HP Anda sendiri. Pembuat aplikasi tidak menerima atau melihatnya.": "On your own phone. The developer never receives or sees it.",
 "Bagaimana cara mencadangkan?": "How do I back up?",
 "Pakai fitur cadangan atau ekspor di aplikasi, lalu simpan filenya di tempat aman. Menghapus aplikasi akan menghapus data di dalamnya.": "Use the backup or export feature in the app and keep the file somewhere safe. Uninstalling the app deletes its data.",
 "Apakah ada iklan atau perlu akun?": "Are there ads or accounts?",
 "Tidak ada iklan dan tidak perlu akun.": "No ads and no account needed.",

 "Ingin belajar keamanan siber": "Want to learn cyber security",
 "Ingin dipelajari": "Want to learn",
 "Hal yang ingin saya pelajari berikutnya.": "What I want to learn next.",
 "Riwayat versi": "Version history",
 "QR code menuju portofolio ini": "QR code to this portfolio",
 "Pindai untuk membuka portofolio ini.": "Scan to open this portfolio.",
 "30 Des 2026": "30 Dec 2026",
 "Perbaikan rilis APK, cadangan data, impor CSV, dan PIN.": "Fixes for APK releases, backups, CSV imports and the PIN.",
 "27 Des 2026": "27 Dec 2026",
 "Alat keuangan dipindah ke tab yang sesuai, dan Setelan menjadi Profil.": "Finance tools moved into matching tabs, and Settings became Profile.",
 "26 Des 2026": "26 Dec 2026",
 "Catatan keuangan, scan struk, anggaran, grafik, dan performa lebih lancar.": "Finance records, receipt scanning, budgets, charts and smoother performance.",
 "25 Des 2026": "25 Dec 2026",
 "Multi-dompet, penyimpanan SQLite, alokasi otomatis, dan tantangan nabung.": "Multiple wallets, SQLite storage, auto allocation and savings challenges.",

 "Lewati ke konten utama": "Skip to main content",
 "Karya": "Work",
 "Keahlian": "Skills",
 "Pendidikan": "Education",
 "Kontak": "Contact",
 "Gelap": "Dark",
 "Terang": "Light",
 "Aktifkan mode gelap": "Turn on dark mode",
 "Aktifkan mode terang": "Turn on light mode",
 "Tutup": "Close",
 "Buka menu navigasi": "Open menu",
 "Tutup menu navigasi": "Close menu",
 "Terbuka untuk diskusi proyek dan peluang kerja.": "Open to talking about projects and opportunities.",
 "Pengembang Android & Web": "Android & Web Developer",
 "Membuat aplikasi Android dan web yang berguna sehari-hari.": "Building Android apps and websites that are useful every day.",
 "Saya Muhammad Aidil, membuat aplikasi Android dan halaman web. Proyek utama saya TabungKu, aplikasi pencatat tabungan yang bisa dipakai offline.": "I'm Muhammad Aidil, and I build Android apps and web pages. My main project is TabungKu, a savings tracker that works offline.",
 "Unduh TabungKu": "Download TabungKu",
 "Lihat karya pilihan": "See my work",
 "Hubungi saya": "Contact me",
 "Fokus utama": "Main focus",
 "Sedang belajar keamanan siber": "Currently learning cyber security",
 "Foto Muhammad Aidil": "Photo of Muhammad Aidil",
 "01 / Karya pilihan": "01 / Selected work",
 "Proyek saya": "My projects",
 "Buka studi kasus untuk membaca catatan teknis dan cara kerja tiap proyek.": "Open a case study for technical notes on each project.",
 "Semua": "All",
 "Cari judul atau teknologi...": "Search title or technology...",
 "Cari proyek berdasarkan judul, peran, atau teknologi": "Search projects by title, role or technology",
 "Hapus": "Clear",
 "Tidak ada proyek yang cocok": "No matching projects",
 "Reset filter & pencarian": "Reset filters",
 "Baca studi kasus": "Read case study",
 "Sorotan": "Spotlight",
 "Lihat TabungKu": "See TabungKu",
 "Tonton video singkatnya, atau ketuk gambar untuk memperbesar.": "Watch the short video, or tap an image to enlarge it.",
 "Gambar diperbesar": "Enlarged image",
 "Beranda": "Home",
 "Riwayat": "History",
 "Profil": "Profile",
 "Layar Beranda TabungKu": "TabungKu Home screen",
 "Layar Target TabungKu": "TabungKu Target screen",
 "Layar Riwayat TabungKu": "TabungKu History screen",
 "Layar Profil TabungKu": "TabungKu Profile screen",
 "02 / Keahlian": "02 / Skills",
 "Yang saya kerjakan": "What I work on",
 "Saya belajar sambil membuat proyek sungguhan, lalu memperbaikinya sedikit demi sedikit.": "I learn by building real projects, then improve them bit by bit.",
 "Pilih salah satu baris untuk melihat rinciannya.": "Choose a row to see the details.",
 "Aplikasi Android": "Android apps",
 "Membuat aplikasi Android dengan Kotlin, seperti TabungKu.": "Building Android apps with Kotlin, such as TabungKu.",
 "Antarmuka dengan Jetpack Compose": "Interfaces with Jetpack Compose",
 "Penyimpanan lokal SQLite": "Local SQLite storage",
 "Widget, pengingat, dan cadangan data": "Widgets, reminders and data backups",
 "Halaman web": "Web pages",
 "Membuat halaman statis dan menerbitkannya lewat GitHub Pages.": "Building static pages and publishing them with GitHub Pages.",
 "HTML dan CSS": "HTML and CSS",
 "Tampilan untuk layar HP": "Layouts for phone screens",
 "Ngoding dari HP": "Coding from a phone",
 "Memakai HP Android sebagai alat kerja.": "Using an Android phone as my work tool.",
 "Editor Acode": "Acode editor",
 "Sedang dipelajari": "Currently learning",
 "Hal yang sedang saya dalami.": "What I'm studying now.",
 "Keamanan siber": "Cyber security",
 "03 / Pendidikan": "03 / Education",
 "Tempat saya bersekolah.": "Where I went to school.",
 "SMA": "High school",
 "Sekolah menengah atas": "Senior high school",
 "04 / Kontak": "04 / Contact",
 "Mari terhubung": "Let's connect",
 "Punya masukan untuk TabungKu atau ingin berdiskusi? Hubungi saya lewat LinkedIn atau GitHub.": "Have feedback on TabungKu or want to talk? Reach me on LinkedIn or GitHub.",
 "Kunjungi GitHub": "Visit GitHub",
 "Kunjungi LinkedIn": "Visit LinkedIn",
 "Kembali ke atas": "Back to top",
 "Konteks & masalah": "Context and problem",
 "Pendekatan teknis": "Technical approach",
 "Cakupan & status hasil": "What was delivered",
 "Tautan": "Links",
 "Peran": "Role",
 "Organisasi": "Organization",
 "Tahun": "Year",
 "Teknologi": "Technology",
 "Proyek sebelumnya": "Previous project",
 "Proyek berikutnya": "Next project",
 "Tutup studi kasus": "Close case study",
 "Pembuat aplikasi": "App developer",
 "Pembuat situs": "Website developer",
 "Proyek pribadi": "Personal project",
 "Unduh APK": "Download APK",
 "Buka situs": "Open website",
 "Lihat repositori": "View repository",
 "Situs TabungKu": "TabungKu website",
 "Aplikasi pencatat tabungan pribadi yang bisa dipakai offline, lengkap dengan target tabungan dan scan struk.": "A personal savings tracker that works offline, with savings targets and receipt scanning.",
 "Saya ingin punya catatan tabungan yang sederhana: target terlihat jelas, bisa dipakai tanpa internet, dan tidak perlu menyambungkan rekening bank. Dari situ TabungKu dibuat.": "I wanted a simple savings record: clear targets, usable without internet, and no bank account to connect. That is how TabungKu started.",
 "Tantangannya, fitur terus bertambah sementara aplikasi harus tetap ringan dan rapi. Data disimpan lokal di SQLite, tata letaknya dirombak agar lebih modern, dan total struk dibaca dengan ML Kit lalu diperiksa dulu sebelum disimpan. Pelajarannya: fitur banyak tidak ada gunanya kalau sulit dipakai.": "The challenge was adding features while keeping the app light and tidy. Data is stored locally in SQLite, the layout was redesigned to feel more modern, and ML Kit reads receipt totals for the user to check before saving. The lesson: many features are useless if they are hard to use.",
 "Multi-dompet dan multi-target tabungan": "Multiple wallets and savings targets",
 "Grafik, anggaran bulanan, ekspor CSV dan PDF": "Charts, monthly budgets, CSV and PDF export",
 "Kunci PIN dan biometrik": "PIN and biometric lock",
 "Widget layar utama dan pengingat": "Home screen widget and reminders",
 "Halaman web untuk memperkenalkan aplikasi TabungKu.": "A web page that introduces the TabungKu app.",
 "Calon pengguna perlu tempat untuk melihat isi aplikasi sebelum mengunduhnya.": "People need a place to see the app before downloading it.",
 "Halaman statis berisi penjelasan dan tangkapan layar aplikasi.": "A static page with an explanation and app screenshots.",
 "Halaman pengenalan aplikasi": "App landing page",
 "Tangkapan layar aplikasi": "App screenshots",
 "Video iklan": "Promo video",
 "Tiga layar aplikasi TabungKu: Target, Beranda, dan Riwayat.": "Three TabungKu screens: Target, Home and History.",
 "Tampilan halaman web TabungKu.": "The TabungKu web page."
};
  function t(s) {
    var k = s.replace(/\s+/g, ' ').trim();
    if (!k) return s;
    var out = EN[k];
    var m;
    if (!out && (m = k.match(/^Menampilkan (\d+) dari (\d+) proyek\.$/))) out = 'Showing ' + m[1] + ' of ' + m[2] + ' projects.';
    if (!out && (m = k.match(/^STUDI KASUS (\d+) \/ (.+)$/))) out = 'CASE STUDY ' + m[1] + ' / ' + m[2];
    if (!out && (m = k.match(/^TabungKu sudah diunduh (.+) kali\.$/))) out = 'TabungKu has been downloaded ' + m[1] + ' times.';
    if (!out && (m = k.match(/^PROYEK (\d+)$/))) out = 'PROJECT ' + m[1];
    if (!out && (m = k.match(/^Tidak ditemukan proyek untuk (.+)\.$/))) out = 'No projects match your search.';
    return out ? s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0] : s;
  }
  var ATTR = ['aria-label', 'alt', 'placeholder', 'data-caption'];
  function walk(node) {
    if (node.nodeType === 3) {
      var v = t(node.nodeValue);
      if (v !== node.nodeValue) node.nodeValue = v;
      return;
    }
    if (node.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(node.tagName)) return;
    ATTR.forEach(function (n) {
      var old = node.getAttribute(n);
      if (old && t(old) !== old) node.setAttribute(n, t(old));
    });
    node.childNodes.forEach(walk);
  }
  document.documentElement.lang = 'en';
  document.title = document.getElementById('sub-theme')
    ? 'About TabungKu | Muhammad Aidil'
    : 'Muhammad Aidil | Android & Web Developer Portfolio';
  document.querySelectorAll('a[href="tabungku.html"], a[data-keep-lang]').forEach(function (a) {
    var parts = a.getAttribute('href').split('#');
    a.setAttribute('href', parts[0] + '?lang=en' + (parts[1] ? '#' + parts[1] : ''));
  });
  walk(document.body);
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else walk(m.target);
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  var toggle = document.getElementById('lang-toggle');
  toggle.textContent = 'ID';
  toggle.setAttribute('href', '?');
  toggle.setAttribute('aria-label', 'Ganti ke Bahasa Indonesia');
});

/* Posisi tiap layar galeri terhadap tengah (-1 sampai 1), dipakai untuk animasi geser. */
document.addEventListener('DOMContentLoaded', function () {
  var strip = document.querySelector('.shots');
  if (!strip) return;
  var waiting = false;
  function update() {
    waiting = false;
    var box = strip.getBoundingClientRect();
    var mid = box.left + box.width / 2;
    Array.prototype.forEach.call(strip.children, function (li) {
      var r = li.getBoundingClientRect();
      var d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / r.width));
      li.style.setProperty('--d', d.toFixed(3));
      li.style.setProperty('--a', Math.abs(d).toFixed(3));
    });
  }
  function queue() {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(update);
    }
  }
  strip.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
});

// Penanda bar bawah meluncur mengikuti bagian yang terlihat
(function () {
  var bar = document.querySelector('.tabbar');
  if (!bar) return;
  var links = Array.prototype.slice.call(bar.querySelectorAll('a'));
  var pill = document.createElement('span');
  pill.className = 'tab-pill';
  pill.setAttribute('aria-hidden', 'true');
  bar.appendChild(pill);
  var waiting = false;
  function update() {
    waiting = false;
    var current = -1;
    links.forEach(function (a, i) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links.length - 1;
    pill.style.opacity = current < 0 ? '0' : '1';
    if (current >= 0) pill.style.transform = 'translateX(' + current * 100 + '%)';
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function queue() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();
