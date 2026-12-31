// Semua teks website dalam tiga bahasa. Bahasa Inggris menentukan bentuknya; dua lainnya wajib lengkap (dicek TypeScript).
// Tanda | di judul Mandarin = tempat boleh ganti baris.
export const langs = ['en', 'id', 'zh'] as const;
export type Lang = (typeof langs)[number];
export const langName: Record<Lang, string> = { en: 'English', id: 'Indonesia', zh: '中文' };
export const langTag: Record<Lang, string> = { en: 'en', id: 'id', zh: 'zh-Hans' };
export const langPath: Record<Lang, string> = { en: '/', id: '/id/', zh: '/zh/' };

const en = {
  metaTitle: 'KapuyPanel: manage cPanel with Claude, Codex and Antigravity',
  metaText: 'Free Windows app and cPanel MCP server. Run your hosting from Claude, Codex and Antigravity in plain words: files, email, DNS, databases, SSL. You decide how often it asks.',
  keywords: ['cPanel MCP server', 'cPanel AI', 'manage cPanel with Claude', 'Claude Code cPanel', 'Codex cPanel', 'Antigravity cPanel', 'web hosting AI', 'cPanel Windows app'],
  skip: 'Skip to content', language: 'Language', mascot: 'The KapuyPanel mascot, a grinning ball of golden slime',
  nav: { how: 'How it works', features: 'Features', app: 'The app', security: 'Security', get: 'Download' },
  hero: {
    title: 'Tell your hosting what to do.', text: 'KapuyPanel connects Claude, Codex, and Antigravity to your cPanel. Ask in plain words, look at what will change, and click Allow.',
    get: 'Download for Windows', github: 'View on GitHub', small: 'Free. Version %s. The app speaks English, Indonesian and Chinese.',
    asks: ['Upload this project to my shop', 'Add a cron job for 2 a.m.', 'Make an email for support'],
  },
  sim: {
    title: 'How KapuyPanel works', lead: 'Your AI does the thinking. KapuyPanel sits between the AI and your hosting, and lets nothing change without you. Pick a request and watch it travel.',
    pick: 'Pick a request', back: 'Back', next: 'Next', again: 'Play again', yourTurn: 'Your turn. Click Allow or Deny.', gateOpen: 'Open', gateShut: 'Closed', on: 'on example.com',
    nodes: [['You', 'ask in plain words'], ['Your AI', 'picks the right function'], ['KapuyPanel', 'on your PC, checks and asks'], ['Your cPanel', 'does the work']],
    rules: { read: 'Only reads: runs right away', change: 'Changes something: asks you first', blocked: 'Account access: only you, in cPanel' },
    chosen: 'Function chosen', nothingYet: 'Nothing has happened on your hosting yet.', allowed: 'Allowed', denied: 'Denied',
    ask: ['You type a request', 'Write it the way you would tell a friend. No commands to learn.'],
    choose: ['Your AI picks a function', 'It searches 902 cPanel functions and prepares the one that fits. It cannot reach your hosting by itself.'],
    checkRead: ['KapuyPanel checks it', 'This request only looks at things, so the gate opens and no window is needed.'],
    checkChange: ['KapuyPanel checks it', 'This request would change your hosting, so the gate stays closed until you decide.'],
    checkBlocked: ['KapuyPanel stops it', 'Passwords and account access are off limits for AI. The gate never opens for this.'],
    window: ['You decide', 'A window on your screen shows exactly what will change. The AI cannot click it. No answer in two minutes means no.'],
    workRead: ['cPanel answers', 'Your hosting sends back the facts. Nothing was changed.'],
    workChange: ['cPanel does the work', 'Only now does the request reach your hosting, and only what you allowed.'],
    workDeny: ['Nothing reaches cPanel', 'The gate stays closed. Your hosting never saw this request.'],
    report: ['Your AI reports back', 'You get the result in plain words, in the same chat.'],
    scenes: [
      { tab: 'Check my site', ask: 'Is my site healthy?', fn: 'analyze', does: 'Check SSL, PHP, disk, logs and email', work: ['SSL expires in 9 days', 'PHP 7.4 no longer gets updates', 'Disk is 82% full'], yes: 'Your site is up, but three things need attention: SSL runs out in 9 days, PHP 7.4 is too old, and the disk is 82% full. Want me to start with SSL?', no: '' },
      { tab: 'Upload a project', ask: 'Upload this project to example.com', fn: 'upload', does: 'Send the folder to public_html', work: ['Back up index.php and style.css', 'Upload 4 files'], yes: 'Done. 4 files are online, and the old versions are saved in a backup.', no: 'You said no, so nothing was uploaded. What would you like instead?' },
      { tab: 'Delete a folder', ask: 'Delete the old site folder', fn: 'file_operation', does: 'Move public_html/old-site to Trash', work: ['Move the folder to Trash'], yes: 'Done. The folder is in Trash, so you can still restore it in cPanel.', no: 'You said no, so the folder is still there.' },
      { tab: 'Change my password', ask: 'Change my cPanel password', fn: 'Users/change_password', does: 'Set a new account password', work: [], yes: 'I’m not allowed to change your password. Please do it yourself in cPanel, under Password & Security.', no: '' },
    ],
  },
  prompts: [['Upload this project to my site', 'Why does my site show error 500?', 'Create a database for the shop', 'Is there malware on my hosting?'], ['Renew the SSL certificate', 'Add a cron job for 2 a.m.', 'Make an email address for support', 'Analyze my domain, change nothing yet']],
  jobs: {
    title: 'Ask once. The boring part is done.', fixed: 'Fixed', rows: ['orders', 'customers', 'products', 'coupons'],
    upload: ['Put a project online', 'Point at a folder and name the site. Files that would be replaced are backed up first.'], error: ['Find out why it broke', 'Your AI reads the error log and points to the line that failed.'],
    mail: ['Create email addresses', 'New mailboxes and forwarders, without the menus.'], cron: ['Run things at night', 'Say when, in normal words. The cron line is written for you.'],
    ssl: ['Keep the padlock closed', 'See when a certificate runs out, and renew it before visitors notice.'], undo: ['Change your mind', 'Deleted files go to Trash, so you can still bring them back in cPanel.'],
    data: ['Set up a database', 'Database, user and access in one go. Anything that touches your data asks you first, unless you turn on full access.'],
  },
  catalog: {
    title: 'cPanel functions, one request away', lead: 'This is the same list your AI searches. What works for you depends on your hosting plan.', label: 'What do you want to do?', hint: 'Try “email”, “cron” or “ssl”',
    failed: 'The list could not be loaded. Reload the page to try again.', count: '%a of %b functions', loading: 'Loading the list', none: 'No match for “%s”', noneHint: 'Try one simpler English word, such as “domain”.',
    kinds: { read: 'Runs right away', write: 'Asks you first', secret: 'Asks you first', blocked: 'Only you, in cPanel' },
    rules: ['only read, so they run right away', 'change something, so it asks you first', 'show secrets, so it asks you too', 'touch account access and stay blocked for AI'],
  },
  app: {
    title: 'It’s also a good app without the AI', alt: 'KapuyPanel %s page with sample data',
    files: ['Files', 'Browse and upload yourself. You don’t need an AI for everything.'], health: ['Health check', 'SSL, PHP version, disk, error log, email records and backups on one page.'],
    accounts: ['Accounts', 'Log in once per hosting account. Every domain on it is added for you.'], security: ['Security', 'See what the last scan found, with the exact file, and hand it to your AI in one click.'],
  },
  watch: {
    title: 'It watches for malware, so you don’t have to', text: 'When your AI opens, KapuyPanel checks your hosting, up to once a day, and speaks up if something looks wrong. It only reads. Your files stay as they are.',
    trust: 'Security you can trust', trustText: 'Your cPanel details stay protected and private, so you can connect your AI with peace of mind.',
  },
  start: { title: 'Running in three steps', steps: [['Download and open', 'Unzip and open KapuyPanel.exe. Keep both files in the same folder. Nothing else to install.'], ['Log in to cPanel', 'Use the same username and password as in your browser. An API token works too.'], ['Connect your AI', 'Click Connect every AI, then reopen your editor and ask for something.']] },
  updates: { title: 'What’s new', tr: {} as Record<string, [string, string[]]> },
  faq: {
    title: 'Good questions', items: [
      ['Can Claude manage my cPanel?', 'Yes. KapuyPanel runs a cPanel MCP server on your PC and connects it to Claude, Codex and Antigravity. You ask in plain words, and it uses your own cPanel account.'],
      ['Does it work with shared hosting?', 'Yes, if you can log in to cPanel. Which functions work depends on what your hosting plan allows.'],
      ['Can the AI change things without asking me?', 'Reading runs right away. Anything that changes your hosting opens a window on your screen and waits for your click. That is the default. If you get tired of clicking, choose automatic edits or full access on the AI permissions page.'],
      ['Can it install and manage WordPress?', 'Yes. Install, reinstall, delete, back up and restore WordPress, and manage its accounts, plugins, themes and posts. Click it in the app or ask your AI. It works on any cPanel hosting.'],
      ['What if my hosting has no cPanel?', 'Log in with SFTP: hostname, port, username and password. You can manage files and look inside databases. Email, domains, SSL and the WordPress page need cPanel.'],
      ['Is KapuyPanel free?', 'Yes, it is free to download and use. You bring your own AI tool.'],
      ['What do I need to run it?', 'Windows 10 or 11 and a cPanel or SFTP account. There is nothing else to install.'],
    ],
  },
  end: { title: 'Your hosting is listening', legal: 'KapuyPanel is an independent project and is not affiliated with cPanel, L.L.C.', by: 'Animations by' },
};
export type Copy = typeof en;

const id: Copy = {
  metaTitle: 'KapuyPanel: kelola cPanel pakai AI (Claude, Codex, Antigravity)',
  metaText: 'Aplikasi Windows gratis untuk mengelola hosting cPanel pakai AI dengan bahasa sehari-hari: file, email, DNS, database, SSL. Kamu yang menentukan seberapa sering AI bertanya.',
  keywords: ['kelola cPanel pakai AI', 'cPanel Claude', 'cPanel MCP server', 'aplikasi hosting AI', 'cPanel bahasa Indonesia'],
  skip: 'Langsung ke isi', language: 'Bahasa', mascot: 'Maskot KapuyPanel, bola lendir emas yang menyeringai',
  nav: { how: 'Cara kerja', features: 'Fitur', app: 'Aplikasi', security: 'Keamanan', get: 'Unduh' },
  hero: {
    title: 'Suruh hosting kamu kerja.', text: 'KapuyPanel menyambungkan Claude, Codex, dan Antigravity ke cPanel kamu. Minta dengan bahasa sehari-hari, lihat apa yang akan berubah, lalu klik Izinkan.',
    get: 'Unduh untuk Windows', github: 'Lihat di GitHub', small: 'Gratis. Versi %s. Aplikasinya berbahasa Indonesia, Inggris, dan Mandarin.',
    asks: ['Upload project ini ke toko saya', 'Buat cron job jam 2 pagi', 'Buatkan email untuk support'],
  },
  sim: {
    title: 'Begini cara kerja KapuyPanel', lead: 'AI yang berpikir. KapuyPanel berdiri di antara AI dan hosting kamu, dan tidak membiarkan apa pun berubah tanpa izinmu. Pilih satu permintaan, lalu ikuti perjalanannya.',
    pick: 'Pilih permintaan', back: 'Mundur', next: 'Lanjut', again: 'Ulangi', yourTurn: 'Giliran kamu. Klik Izinkan atau Tolak.', gateOpen: 'Terbuka', gateShut: 'Tertutup', on: 'di example.com',
    nodes: [['Kamu', 'minta dengan bahasa biasa'], ['AI kamu', 'memilih fungsi yang tepat'], ['KapuyPanel', 'di PC kamu, memeriksa dan bertanya'], ['cPanel kamu', 'mengerjakannya']],
    rules: { read: 'Hanya membaca: langsung jalan', change: 'Mengubah sesuatu: tanya kamu dulu', blocked: 'Akses akun: hanya kamu, di cPanel' },
    chosen: 'Fungsi yang dipilih', nothingYet: 'Belum ada yang terjadi di hosting kamu.', allowed: 'Diizinkan', denied: 'Ditolak',
    ask: ['Kamu mengetik permintaan', 'Tulis seperti menyuruh teman. Tidak ada perintah yang perlu dihafal.'],
    choose: ['AI memilih fungsinya', 'AI mencari di antara 902 fungsi cPanel dan menyiapkan yang cocok. AI tidak bisa langsung masuk ke hosting kamu.'],
    checkRead: ['KapuyPanel memeriksa', 'Permintaan ini hanya melihat-lihat, jadi gerbang dibuka dan jendela izin tidak perlu muncul.'],
    checkChange: ['KapuyPanel memeriksa', 'Permintaan ini akan mengubah hosting, jadi gerbang tetap tertutup sampai kamu memutuskan.'],
    checkBlocked: ['KapuyPanel menghentikannya', 'Password dan akses akun terlarang untuk AI. Gerbang tidak pernah dibuka untuk ini.'],
    window: ['Kamu yang memutuskan', 'Jendela di layar menunjukkan persis apa yang akan berubah. AI tidak bisa mengekliknya. Dua menit tanpa jawaban berarti tidak.'],
    workRead: ['cPanel menjawab', 'Hosting mengirim balik datanya. Tidak ada yang diubah.'],
    workChange: ['cPanel mengerjakan', 'Baru sekarang permintaan sampai ke hosting, dan hanya yang kamu izinkan.'],
    workDeny: ['Tidak ada yang sampai ke cPanel', 'Gerbang tetap tertutup. Hosting kamu tidak pernah menerima permintaan ini.'],
    report: ['AI melapor ke kamu', 'Hasilnya dijelaskan dengan bahasa biasa, di chat yang sama.'],
    scenes: [
      { tab: 'Cek website saya', ask: 'Website saya sehat tidak?', fn: 'analyze', does: 'Cek SSL, PHP, disk, log, dan email', work: ['SSL habis dalam 9 hari', 'PHP 7.4 sudah tidak dapat pembaruan', 'Disk terisi 82%'], yes: 'Website kamu bisa dibuka, tapi ada tiga hal yang perlu diperhatikan: SSL habis dalam 9 hari, PHP 7.4 sudah terlalu tua, dan disk terisi 82%. Mau saya mulai dari SSL?', no: '' },
      { tab: 'Upload project', ask: 'Upload project ini ke example.com', fn: 'upload', does: 'Kirim folder ke public_html', work: ['Backup index.php dan style.css', 'Upload 4 file'], yes: 'Selesai. 4 file sudah online, dan versi lamanya tersimpan di backup.', no: 'Kamu menolak, jadi tidak ada yang di-upload. Mau diganti bagaimana?' },
      { tab: 'Hapus folder', ask: 'Hapus folder website lama', fn: 'file_operation', does: 'Pindahkan public_html/old-site ke Trash', work: ['Pindahkan folder ke Trash'], yes: 'Selesai. Foldernya ada di Trash, jadi masih bisa dikembalikan lewat cPanel.', no: 'Kamu menolak, jadi foldernya masih ada.' },
      { tab: 'Ganti password', ask: 'Ganti password cPanel saya', fn: 'Users/change_password', does: 'Pasang password akun baru', work: [], yes: 'Saya tidak boleh mengganti password kamu. Silakan ganti sendiri di cPanel, di menu Password & Security.', no: '' },
    ],
  },
  prompts: [['Upload project ini ke website saya', 'Kenapa website saya error 500?', 'Buatkan database untuk toko', 'Ada malware di hosting saya?'], ['Perpanjang sertifikat SSL', 'Buat cron job jam 2 pagi', 'Buatkan email untuk support', 'Analisa domain saya, jangan ubah apa pun dulu']],
  jobs: {
    title: 'Minta sekali. Urusan ribet beres.', fixed: 'Beres', rows: ['pesanan', 'pelanggan', 'produk', 'kupon'],
    upload: ['Online-kan project', 'Tunjuk foldernya dan sebut websitenya. File yang akan ditimpa dibackup dulu.'], error: ['Cari tahu kenapa rusak', 'AI membaca error log dan menunjukkan baris yang bermasalah.'],
    mail: ['Buat alamat email', 'Mailbox dan forwarder baru, tanpa cari-cari menu.'], cron: ['Jalankan tugas malam hari', 'Sebut jamnya dengan bahasa biasa. Baris cron-nya dibuatkan.'],
    ssl: ['Gembok selalu terkunci', 'Lihat kapan sertifikat habis, dan perpanjang sebelum pengunjung sadar.'], undo: ['Berubah pikiran', 'File yang dihapus masuk Trash, jadi masih bisa dikembalikan di cPanel.'],
    data: ['Siapkan database', 'Database, user, dan aksesnya sekaligus. Apa pun yang menyentuh datamu tanya dulu, kecuali kamu menyalakan Akses penuh.'],
  },
  catalog: {
    title: 'fungsi cPanel, tinggal minta', lead: 'Ini daftar yang sama dengan yang dicari AI kamu. Namanya berbahasa Inggris, seperti di cPanel. Yang bisa dipakai tergantung paket hosting kamu.', label: 'Mau melakukan apa?', hint: 'Coba “email”, “cron”, atau “ssl”',
    failed: 'Daftar gagal dimuat. Muat ulang halaman untuk mencoba lagi.', count: '%a dari %b fungsi', loading: 'Memuat daftar', none: 'Tidak ada yang cocok dengan “%s”', noneHint: 'Coba satu kata bahasa Inggris yang lebih sederhana, misalnya “domain”.',
    kinds: { read: 'Langsung jalan', write: 'Tanya kamu dulu', secret: 'Tanya kamu dulu', blocked: 'Hanya kamu, di cPanel' },
    rules: ['hanya membaca, jadi langsung jalan', 'mengubah sesuatu, jadi tanya kamu dulu', 'menampilkan rahasia, jadi tanya kamu juga', 'menyentuh akses akun dan selalu diblokir untuk AI'],
  },
  app: {
    title: 'Tanpa AI pun tetap enak dipakai', alt: 'Halaman %s KapuyPanel dengan data contoh',
    files: ['File', 'Jelajahi dan upload sendiri. Tidak semuanya perlu AI.'], health: ['Analisa', 'SSL, versi PHP, disk, error log, email, dan backup di satu halaman.'],
    accounts: ['Akun', 'Login sekali per akun hosting. Semua domain di dalamnya otomatis ditambahkan.'], security: ['Keamanan', 'Lihat temuan scan terakhir lengkap dengan filenya, lalu serahkan ke AI dengan satu klik.'],
  },
  watch: {
    title: 'Malware diawasi, kamu tenang saja', text: 'Saat AI kamu dibuka, KapuyPanel memeriksa hosting, paling banyak sekali sehari, dan memberi tahu kalau ada yang aneh. Hanya membaca. File kamu tidak diubah.',
    trust: 'Keamanan terjamin', trustText: 'Data cPanel kamu tetap terlindungi dan pribadi, jadi kamu bisa menyambungkan AI dengan tenang.',
  },
  start: { title: 'Tiga langkah, langsung jalan', steps: [['Unduh dan buka', 'Ekstrak zip-nya, lalu buka KapuyPanel.exe. Simpan kedua file di folder yang sama. Tidak perlu memasang apa pun lagi.'], ['Login ke cPanel', 'Pakai username dan password yang sama seperti di browser. API token juga bisa.'], ['Sambungkan AI', 'Klik Hubungkan semua AI, buka ulang editor kamu, lalu minta sesuatu.']] },
  updates: { title: 'Yang baru', tr: {
    '0.13.0': ['Akun SFTP, dan isi database bisa dilihat', ['Hosting atau VPS tanpa cPanel? Login pakai SFTP: Hostname, Port, Username, dan Password.', 'Lihat, upload, dan edit file di server itu sendiri, atau minta ke AI dengan jendela Izinkan yang sama.', 'Buka database apa pun di aplikasi: lihat tabelnya, lalu isinya, 50 baris sekali tampil. Berlaku untuk akun cPanel dan SFTP.', 'Di akun SFTP, database milik WordPress, Laravel, CodeIgniter, dan Joomla ditemukan otomatis. Yang lain bisa ditambahkan sendiri.', 'File yang ditimpa lewat SFTP disimpan dulu di komputer kamu, dan file yang dibuang bisa dikembalikan.']], '0.12.0': ['WordPress, dari pasang sampai perbaikan', ['Pasang WordPress di domain atau subfolder dalam sekitar satu menit, lewat halaman WordPress yang baru atau minta ke AI.', 'Install ulang: perbaiki file inti tanpa menghapus isi website, atau mulai dari nol.', 'Hapus dengan aman. Website dan databasenya masuk ke backup dulu dan bisa dipulihkan.', 'Kelola akun, plugin, tema, pembaruan, tulisan, halaman, media, dan pengaturan, juga saat website mati karena plugin rusak.', 'Jalan di semua hosting cPanel, tanpa installer tambahan.']], '0.11.0': ['Atur seberapa sering AI bertanya', ['Halaman baru Izin AI dengan tiga mode: Selalu tanya, Edit otomatis, dan Akses penuh.', 'Edit otomatis: edit dan upload langsung jalan karena versi lamanya disimpan. Menghapus dan mengubah database tetap bertanya.', 'Akses penuh: semua jalan tanpa jendela, termasuk menghapus, database, dan data rahasia. Pakai kalau kamu percaya AI-nya dan punya backup.', 'KapuyPanel tetap selalu bertanya sampai kamu menggantinya, dan semua yang dikerjakan AI tetap tercatat di Aktivitas AI.']], '0.10.1': ['Menghubungkan AI sudah normal lagi', ['Diperbaiki: tombol "Hubungkan semua AI" berhenti karena error npm.', 'Diperbaiki: jendela Izinkan dan pemeriksaan otomatis tidak mau terbuka dari aplikasi yang diunduh.', 'Kalau kamu memakai 0.9.0 atau 0.10.0, silakan perbarui.']], '0.10.0': ['Setiap chat baru langsung kenal KapuyPanel', ['Chat baru otomatis dikenalkan ke KapuyPanel, jadi AI tahu apa saja yang bisa dikerjakan dan caranya.', 'Halaman Koneksi AI punya prompt siap pakai. Salin, lalu tempel di chat mana pun.', 'Bahasa prompt mengikuti bahasa aplikasi: Indonesia, Inggris, atau Mandarin.']], '0.9.0': ['Jalan sendiri', ['KapuyPanel sekarang jalan sendiri. Tidak perlu lagi memasang Node.js.', 'Cukup unduh dan buka.']], '0.8.1': ['Pertama buka lebih lancar', ['Windows lebih mengenali aplikasinya saat pertama kali dibuka.']],
    '0.8.0': ['Kunci tambahan untuk login', ['Kamu bisa menambah kunci ekstra untuk login yang tersimpan.', 'Data login kamu tidak pernah dilihat AI.']], '0.7.0': ['Tempat login yang lebih aman', ['Login yang tersimpan terlindungi di perangkat kamu sendiri.', 'File yang disalin tidak berguna di komputer lain.']],
    '0.6.0': ['Tidak ada yang berubah sebelum kamu klik Izinkan', ['Jendela menunjukkan AI mana yang meminta, websitenya, dan tindakannya.', 'Dua menit tanpa jawaban berarti tidak.', 'Edit dan upload bisa diizinkan 15 menit. Menghapus dan mengubah database selalu bertanya.']], '0.5.0': ['Cek malware otomatis', ['Scan yang hanya membaca berjalan saat chat AI dibuka, paling banyak sekali sehari, dan memberi tahu kalau ada yang mencurigakan.']],
  } },
  faq: {
    title: 'Tanya jawab', items: [
      ['Apa itu KapuyPanel?', 'Aplikasi Windows yang menyambungkan Claude, Codex, dan Antigravity ke cPanel kamu lewat MCP server di PC kamu. Kamu cukup minta dengan kalimat biasa, misalnya “cek kenapa website saya error 500”.'],
      ['Bisa untuk shared hosting?', 'Bisa, asalkan kamu punya login cPanel. Fitur yang jalan tergantung paket hosting kamu.'],
      ['Apakah AI bisa mengubah hosting tanpa izin?', 'Membaca data langsung jalan, tetapi setiap perubahan membuka jendela di layar kamu dan menunggu klik. Itu setelan awalnya. Kalau capek klik, pilih Edit otomatis atau Akses penuh di halaman Izin AI.'],
      ['Bisa memasang dan mengurus WordPress?', 'Bisa. Pasang, install ulang, hapus, backup, dan pulihkan WordPress, juga urus akun, plugin, tema, dan tulisannya. Klik di aplikasi atau minta ke AI. Jalan di semua hosting cPanel.'],
      ['Bagaimana kalau hosting saya tidak punya cPanel?', 'Login pakai SFTP: Hostname, Port, Username, dan Password. Kamu bisa mengurus file dan melihat isi database. Email, domain, SSL, dan halaman WordPress tetap butuh cPanel.'],
      ['Apakah gratis?', 'Ya, gratis diunduh dan dipakai. AI-nya memakai akun kamu sendiri.'],
      ['Apa saja yang dibutuhkan?', 'Windows 10 atau 11 dan akun cPanel atau SFTP. Tidak perlu memasang apa pun lagi.'],
    ],
  },
  end: { title: 'Hosting kamu siap disuruh', legal: 'KapuyPanel adalah proyek independen dan tidak berafiliasi dengan cPanel, L.L.C.', by: 'Animasi dari' },
};

const zh: Copy = {
  metaTitle: 'KapuyPanel：用 Claude、Codex、Antigravity 管理 cPanel',
  metaText: '免费的 Windows 应用和 cPanel MCP 服务器。用日常语言让 AI 管理你的虚拟主机：文件、邮箱、DNS、数据库、SSL。AI 多久问一次，由你决定。',
  keywords: ['cPanel MCP 服务器', 'AI 管理 cPanel', 'Claude cPanel', 'Codex cPanel', '虚拟主机 AI', 'cPanel 中文'],
  skip: '跳到正文', language: '语言', mascot: 'KapuyPanel 吉祥物，一个咧嘴笑的金色史莱姆球',
  nav: { how: '工作原理', features: '功能', app: '应用', security: '安全', get: '下载' },
  hero: {
    title: '主机的事，|说一声|就好。', text: 'KapuyPanel 把 Claude、Codex 和 Antigravity 连接到你的 cPanel。用日常语言提出要求，看清会改什么，再点击“允许”。',
    get: '下载 Windows 版', github: '在 GitHub 查看', small: '免费。版本 %s。应用支持中文、英文和印尼文。',
    asks: ['把这个项目上传到我的商店', '添加凌晨 2 点的定时任务', '给客服建一个邮箱'],
  },
  sim: {
    title: 'KapuyPanel |是怎么|工作的', lead: 'AI 负责思考。KapuyPanel 守在 AI 和你的主机之间，没有你的同意，什么都不会改变。选一个请求，看看它怎么走。',
    pick: '选择一个请求', back: '上一步', next: '下一步', again: '重新播放', yourTurn: '轮到你了，请点击“允许”或“拒绝”。', gateOpen: '已打开', gateShut: '已关闭', on: '网站：example.com',
    nodes: [['你', '用日常语言提要求'], ['你的 AI', '挑选合适的函数'], ['KapuyPanel', '在你的电脑上检查并询问'], ['你的 cPanel', '执行操作']],
    rules: { read: '只读取：直接运行', change: '会改动：先问你', blocked: '账户权限：只能由你在 cPanel 操作' },
    chosen: '选中的函数', nothingYet: '你的主机上还没有发生任何事。', allowed: '已允许', denied: '已拒绝',
    ask: ['你输入请求', '像跟朋友说话一样写就行，不用记任何命令。'],
    choose: ['AI 挑选函数', 'AI 在 902 个 cPanel 函数中查找并准备好合适的那个。它自己无法直接进入你的主机。'],
    checkRead: ['KapuyPanel 检查', '这个请求只是查看，所以闸门打开，不需要弹出窗口。'],
    checkChange: ['KapuyPanel 检查', '这个请求会改动你的主机，所以在你决定之前，闸门一直关着。'],
    checkBlocked: ['KapuyPanel 拦下请求', '密码和账户权限不允许 AI 操作，闸门永远不会为它打开。'],
    window: ['由你决定', '屏幕上的窗口会列出具体改动。AI 无法替你点击。两分钟没有回应就算拒绝。'],
    workRead: ['cPanel 返回结果', '主机把信息发回来，没有任何改动。'],
    workChange: ['cPanel 执行操作', '到这一步请求才真正到达主机，而且只执行你允许的内容。'],
    workDeny: ['cPanel 什么都没收到', '闸门保持关闭，你的主机从未收到这个请求。'],
    report: ['AI 向你汇报', '在同一个聊天里，用简单的话告诉你结果。'],
    scenes: [
      { tab: '检查网站', ask: '我的网站状态正常吗？', fn: 'analyze', does: '检查 SSL、PHP、磁盘、日志和邮件', work: ['SSL 还有 9 天到期', 'PHP 7.4 已停止更新', '磁盘已用 82%'], yes: '网站可以打开，但有三点要注意：SSL 还有 9 天到期，PHP 7.4 太旧，磁盘已用 82%。要我先处理 SSL 吗？', no: '' },
      { tab: '上传项目', ask: '把这个项目上传到 example.com', fn: 'upload', does: '把文件夹发送到 public_html', work: ['备份 index.php 和 style.css', '上传 4 个文件'], yes: '完成。4 个文件已上线，旧版本保存在备份里。', no: '你拒绝了，所以没有上传任何内容。你想怎么改？' },
      { tab: '删除文件夹', ask: '删除旧网站的文件夹', fn: 'file_operation', does: '把 public_html/old-site 移到回收站', work: ['把文件夹移到回收站'], yes: '完成。文件夹在回收站里，仍然可以在 cPanel 中恢复。', no: '你拒绝了，所以文件夹还在。' },
      { tab: '修改密码', ask: '修改我的 cPanel 密码', fn: 'Users/change_password', does: '设置新的账户密码', work: [], yes: '我不能修改你的密码。请你自己在 cPanel 的 Password & Security 中修改。', no: '' },
    ],
  },
  prompts: [['把这个项目上传到我的网站', '为什么我的网站显示 500 错误？', '给商店建一个数据库', '我的主机上有恶意软件吗？'], ['续期 SSL 证书', '添加凌晨 2 点的定时任务', '给客服建一个邮箱', '分析我的域名，先不要改动']],
  jobs: {
    title: '说一次，|麻烦事|就办好了', fixed: '修好了', rows: ['订单', '客户', '商品', '优惠券'],
    upload: ['让项目上线', '指定文件夹和网站就行。会被覆盖的文件会先备份。'], error: ['找出故障原因', 'AI 会读取错误日志，指出出错的那一行。'],
    mail: ['创建邮箱地址', '新邮箱和转发，不用翻菜单。'], cron: ['让任务在夜里运行', '用平常的话说时间，定时任务会替你写好。'],
    ssl: ['小锁一直锁好', '查看证书何时到期，在访客发现之前续期。'], undo: ['改变主意了', '删除的文件会进回收站，还能在 cPanel 里找回来。'],
    data: ['建好数据库', '数据库、用户和权限一次完成。凡是动到数据的操作都会先问你，除非你开启了完全访问。'],
  },
  catalog: {
    title: '个 cPanel 函数，说一声就能用', lead: '这就是 AI 搜索的那份列表。名称和 cPanel 一样是英文。能用哪些取决于你的主机套餐。', label: '你想做什么？', hint: '试试 “email”、“cron” 或 “ssl”',
    failed: '列表加载失败，请刷新页面重试。', count: '%b 个函数中的 %a 个', loading: '正在加载列表', none: '没有找到 “%s”', noneHint: '换一个更简单的英文词试试，例如 “domain”。',
    kinds: { read: '直接运行', write: '先问你', secret: '先问你', blocked: '只能由你操作' },
    rules: ['个只读取，直接运行', '个会改动内容，会先问你', '个会显示机密，也会先问你', '个涉及账户权限，始终禁止 AI 使用'],
  },
  app: {
    title: '不用 AI，|也是|好用的应用', alt: 'KapuyPanel 的%s页面，使用示例数据',
    files: ['文件', '自己浏览和上传。不是每件事都需要 AI。'], health: ['健康检查', 'SSL、PHP 版本、磁盘、错误日志、邮件记录和备份，都在一页。'],
    accounts: ['账户', '每个主机账户只需登录一次，里面的域名会自动添加。'], security: ['安全', '查看上次扫描的发现和具体文件，一键交给 AI。'],
  },
  watch: {
    title: '恶意软件|有它盯着，|你放心', text: '打开 AI 时，KapuyPanel 会检查你的主机，每天最多一次，发现异常就告诉你。它只读取，不会动你的文件。',
    trust: '安全有保障', trustText: '你的 cPanel 信息受到保护且保持私密，可以放心连接 AI。',
  },
  start: { title: '三步|就能用', steps: [['下载并打开', '解压后打开 KapuyPanel.exe。两个文件要放在同一个文件夹。不用再安装别的东西。'], ['登录 cPanel', '使用和浏览器里相同的用户名和密码，也可以用 API 令牌。'], ['连接你的 AI', '点击“连接所有 AI”，重新打开编辑器，然后提出要求。']] },
  updates: { title: '更新内容', tr: {
    '0.13.0': ['SFTP 账户，还能查看数据库内容', ['主机或 VPS 没有 cPanel？用 SFTP 登录：主机名、端口、用户名和密码。', '自己浏览、上传和编辑服务器上的文件，也可以交给 AI，确认窗口照常出现。', '在应用里打开任意数据库：先看数据表，再看内容，每次 50 行。cPanel 和 SFTP 账户都支持。', '使用 SFTP 账户时，会自动找到 WordPress、Laravel、CodeIgniter 和 Joomla 的数据库，其他的可以手动添加。', '通过 SFTP 覆盖的文件会先保存到你的电脑，删除的文件也可以恢复。']], '0.12.0': ['WordPress：从安装到修复', ['约一分钟即可在域名或子文件夹安装 WordPress，可用新的 WordPress 页面，也可以直接告诉 AI。', '重新安装：保留内容只修复核心文件，或从头开始。', '安全删除：网站和数据库会先备份，之后可以恢复。', '管理账户、插件、主题、更新、文章、页面、媒体和设置，即使插件损坏导致网站打不开也能处理。', '适用于任何 cPanel 主机，无需额外的安装工具。']], '0.11.0': ['自己决定 AI 多久问一次', ['新增“AI 权限”页面，有三种模式：每次都问、自动编辑、完全访问。', '自动编辑：编辑和上传会直接执行，因为旧版本已保存。删除和修改数据库仍会询问。', '完全访问：所有操作都不再弹窗，包括删除、数据库和机密。请在信任 AI 并且有备份时使用。', '在你更改之前，KapuyPanel 仍然每次都问；AI 做的一切都会记录在“AI 活动”中。']], '0.10.1': ['连接 AI 恢复正常', ['已修复：点击“连接所有 AI”时因 npm 错误而中断。', '已修复：下载版应用无法打开确认窗口，也无法启动自动检查。', '如果您正在使用 0.9.0 或 0.10.0，请更新。']], '0.10.0': ['新聊天也认识 KapuyPanel', ['新聊天会自动了解 KapuyPanel，AI 知道能做什么、该怎么用。', '“AI 连接”页面提供现成的提示词，复制后粘贴到任意聊天即可。', '提示词语言跟随应用语言：中文、英文或印尼文。']], '0.9.0': ['可以独立运行', ['KapuyPanel 现在可以独立运行，不再需要安装 Node.js。', '下载后打开就能用。']], '0.8.1': ['首次打开更顺畅', ['首次打开时，Windows 能更好地识别这个应用。']],
    '0.8.0': ['给登录信息再加一把锁', ['你可以为保存的登录信息再加一把锁。', 'AI 永远看不到你的登录信息。']], '0.7.0': ['登录信息更安全', ['保存的登录信息在你自己的设备上受到保护。', '文件被复制到别的电脑上也没有用。']],
    '0.6.0': ['点击“允许”之前什么都不会改变', ['窗口会显示是哪个 AI、哪个网站、什么操作。', '两分钟没有回应就算拒绝。', '编辑和上传可以允许 15 分钟。删除和修改数据库每次都会询问。']], '0.5.0': ['自动检查恶意软件', ['打开 AI 聊天时进行只读扫描，每天最多一次，发现可疑情况就提醒你。']],
  } },
  faq: {
    title: '常见问题', items: [
      ['Claude 能管理我的 cPanel 吗？', '可以。KapuyPanel 在你的电脑上运行 cPanel MCP 服务器，并连接到 Claude、Codex 和 Antigravity。你用日常语言提要求，它使用你自己的 cPanel 账户。'],
      ['支持共享虚拟主机吗？', '只要你能登录 cPanel 就可以。能用哪些函数取决于你的主机套餐。'],
      ['AI 会不会不问我就改东西？', '读取会直接运行。任何改动都会在你的屏幕上弹出窗口，等你点击。这是默认设置。如果不想每次都点，可以在“AI 权限”页面选择自动编辑或完全访问。'],
      ['可以安装和管理 WordPress 吗？', '可以。安装、重装、删除、备份和恢复 WordPress，还能管理账户、插件、主题和文章。在应用里点击，或直接告诉 AI。适用于任何 cPanel 主机。'],
      ['我的主机没有 cPanel 怎么办？', '用 SFTP 登录：主机名、端口、用户名和密码。你可以管理文件，也可以查看数据库内容。邮箱、域名、SSL 和 WordPress 页面仍需要 cPanel。'],
      ['KapuyPanel 免费吗？', '免费下载和使用。AI 工具使用你自己的账户。'],
      ['需要什么条件？', 'Windows 10 或 11，以及一个 cPanel 或 SFTP 账户。不用再安装别的东西。'],
    ],
  },
  end: { title: '你的主机|正在听', legal: 'KapuyPanel 是独立项目，与 cPanel, L.L.C. 没有关联。', by: '动画来自' },
};

export const copies: Record<Lang, Copy> = { en, id, zh };
