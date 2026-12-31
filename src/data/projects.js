export const projectCategories = [
  { id: "all", label: { id: "Semua", en: "All" } },
  { id: "saas", label: { id: "SaaS & Infra", en: "SaaS & Infra" } },
  { id: "mobile", label: { id: "Mobile & Realtime", en: "Mobile & Realtime" } },
  { id: "ai", label: { id: "AI & Automation", en: "AI & Automation" } },
  { id: "web", label: { id: "Web App & CMS", en: "Web App & CMS" } },
  { id: "iot", label: { id: "IoT & Microservice", en: "IoT & Microservice" } },
];

export const projects = [
  {
    slug: "cepatjadiweb",
    title: "CepatJadiWeb.id",
    category: "saas",
    featured: true,
    year: "2026 – Present",
    status: { id: "Venture Aktif", en: "Current Venture" },
    role: {
      id: "Founder & Full Stack Architect",
      en: "Founder & Full Stack Architect",
    },
    summary: {
      id: "Platform managed website multi-server ('terima beres') untuk UMKM & bisnis Indonesia dengan isolasi tenant, CRM customizable, Cron Sync, dan SFTP.",
      en: "Multi-server turnkey website platform for Indonesian SMEs with isolated tenants, customizable CRM, Cron Sync, and secure SFTP.",
    },
    description: {
      id: "CepatJadiWeb.id adalah platform layanan pembuatan dan pengelolaan website bisnis terima beres. Saya merancang seluruh arsitekturnya sebagai sistem multi-server yang mampu melakukan scaling lebih dari 2 node server: Server 1 menjalankan CJW Landing, SuperAdmin App, dan Admin CRM App, sedangkan Server 2+ menjalankan Tenant Landing masing-masing klien secara terisolasi. Sinkronisasi data antar server dijalankan menggunakan Cron Sync (bukan WebSocket) dan sinkronisasi file melalui SFTP demi keamanan dan stabilitas tinggi.",
      en: "CepatJadiWeb.id is a managed turnkey website platform built for Indonesian SMEs and growing businesses. Architected as a multi-server system scalable beyond 2 nodes: Server 1 runs CJW Landing, the SuperAdmin App, and the Admin CRM App, while Server 2+ hosts isolated Tenant Landing websites. Cross-server data sync relies on Cron Sync (rather than WebSockets) paired with SFTP file synchronization for stronger security and operational reliability.",
    },
    highlights: {
      id: [
        "Arsitektur Multi-Server (>2 node): Server 1 (CJW Landing, SuperAdmin App, Admin CRM App) terpisah dari Server 2+ (Tenant Landing).",
        "Sinkronisasi aman via Cron Sync & SFTP file sync terintegrasi Hostinger OpenAPI — tanpa mengekspos koneksi WebSocket antar server.",
        "Admin CRM fleksibel dengan kustomisasi data tenant (katalog produk, berita/artikel, info bisnis) dan Mode Impersonasi dari SuperAdmin.",
        "Isolasi database per tenant dengan pemantauan kapasitas slot server & laporan finansial di Dashboard SuperAdmin.",
      ],
      en: [
        "Multi-server topology scalable beyond 2 nodes: Server 1 (CJW Landing, SuperAdmin App, Admin CRM App) decoupled from Server 2+ (Tenant Landings).",
        "Secure Cron Sync and SFTP file synchronization integrated with Hostinger OpenAPI rather than persistent WebSockets.",
        "Customizable tenant Admin CRM (products, articles, business settings) with one-click SuperAdmin impersonation mode.",
        "Per-tenant database isolation paired with live infrastructure slot monitoring and financial reporting.",
      ],
    },
    stack: [
      "Laravel",
      "Multi-Server",
      "Cron Sync",
      "SFTP",
      "Hostinger OpenAPI",
      "Admin CRM",
      "MySQL",
      "Tailwind CSS",
    ],
    links: {
      web: "https://cepatjadiweb.id/",
    },
    images: [
      "/assets/proyek/cepatjadiweb/1.webp",
      "/assets/proyek/cepatjadiweb/2.webp",
      "/assets/proyek/cepatjadiweb/3.webp",
      "/assets/proyek/cepatjadiweb/4.webp",
      "/assets/proyek/cepatjadiweb/5.webp",
      "/assets/proyek/cepatjadiweb/6.webp",
    ],
  },
  {
    slug: "zstow",
    title: "ZSTow — On-Demand Towing App",
    category: "mobile",
    featured: true,
    year: "2026",
    status: { id: "On Progress", en: "On Progress" },
    role: {
      id: "Full Stack & Mobile Engineer",
      en: "Full Stack & Mobile Engineer",
    },
    summary: {
      id: "Aplikasi derek darurat on-demand ala ride-hailing untuk ZSTowing dengan live tracking driver, OTP WhatsApp, dan estimasi rute Google Maps.",
      en: "On-demand emergency towing app for ZSTowing with live driver tracking, WhatsApp OTP auth, and Google Maps route estimation.",
    },
    description: {
      id: "ZSTow adalah platform derek darurat on-demand yang menghubungkan pengemudi yang mengalami kendala di jalan dengan armada flatbed/towing terdekat secara realtime. Dibangun dalam ekosistem multi-aplikasi: aplikasi Customer berbasis React Native, portal Admin & operasional berbasis React, serta backend Laravel yang memanfaatkan Laravel Reverb WebSocket untuk pembaruan posisi dan status pesanan secara langsung, WAHA API untuk pengiriman OTP WhatsApp otomatis, Google Cloud Console Maps untuk kalkulasi rute/jarak, serta orkestrasi Docker.",
      en: "ZSTow is an on-demand emergency towing platform connecting stranded motorists with nearby flatbed and towing units in real time. Engineered as a multi-client ecosystem: a React Native customer app, React operational/admin portal, and Laravel backend powered by Laravel Reverb WebSockets for live tracking and dispatch, WAHA API for automated WhatsApp OTP verification, Google Cloud Console Maps for routing and distance pricing, and Docker deployment.",
    },
    highlights: {
      id: [
        "Aplikasi Customer berbasis React Native dengan pemilihan tipe kendaraan (EV, Sedan, SUV 4x4, Sport/Ceper, Niaga, Motor) & kalkulasi rute/estimasi tarif.",
        "Portal Admin & Driver berbasis React dengan peta pelacakan langsung, tombol darurat SOS, chat, dan dompet operasional.",
        "Realtime dispatch & tracking menggunakan WebSocket Laravel Reverb.",
        "Autentikasi cepat via OTP WhatsApp otomatis menggunakan WAHA API, integrasi Google Cloud Console Maps, dan containerized dengan Docker.",
      ],
      en: [
        "React Native customer app supporting vehicle-type selection (EV, Sedan, 4x4, Sport, Commercial, Motorcycle) and route-based fare estimation.",
        "React Admin & Driver portal featuring live fleet map, SOS emergency button, in-app chat, and driver wallet.",
        "Real-time order dispatch and live unit tracking powered by Laravel Reverb WebSockets.",
        "Automated WhatsApp OTP via WAHA API, Google Cloud Console Maps routing, and Docker containerization.",
      ],
    },
    stack: [
      "Laravel",
      "React",
      "React Native",
      "Laravel Reverb (WebSocket)",
      "WAHA API (WhatsApp OTP)",
      "Google Cloud Maps",
      "Docker",
    ],
    links: {},
    images: [
      "/assets/proyek/zstow/1.webp",
      "/assets/proyek/zstow/2.webp",
      "/assets/proyek/zstow/3.webp",
      "/assets/proyek/zstow/4.webp",
      "/assets/proyek/zstow/5.webp",
    ],
  },
  {
    slug: "flowtomasi",
    title: "Flowtomasi — WhatsApp Workflow Automation",
    category: "ai",
    featured: true,
    year: "2026",
    status: { id: "Internal / Private", en: "Private Product" },
    role: {
      id: "Full Stack Engineer",
      en: "Full Stack Engineer",
    },
    summary: {
      id: "Builder otomasi alur kerja visual (node-based canvas) untuk WhatsApp dengan Backend-Driven UI (BDUI), AI Assistant Hub, dan Intent Analysis.",
      en: "Node-based visual WhatsApp workflow automation platform featuring Backend-Driven UI (BDUI), AI Assistant Hub, and Intent Analysis.",
    },
    description: {
      id: "Platform otomasi alur kerja visual (node-based canvas) untuk WhatsApp yang mengintegrasikan AI Assistant Hub, penjadwalan siaran, dan routing dokumen bisnis secara cerdas. Mengadopsi arsitektur Backend-Driven UI (BDUI) pada kanvas interaktif agar skema node dan logika dinamis dapat di-deploy langsung dari backend tanpa rebuild frontend, dilengkapi Intent Analysis dan eksekusi multi-agen AI secara real-time.",
      en: "A node-based visual workflow automation platform for WhatsApp featuring an intelligent AI Assistant Hub, scheduled broadcasts, and automated business document routing. Architected with Backend-Driven UI (BDUI) on an interactive canvas so dynamic custom node schemas deploy directly from the backend with zero frontend rebuilds, integrated with Intent Analysis and real-time multi-agent AI execution.",
    },
    highlights: {
      id: [
        "Kanvas node-based interaktif dengan arsitektur Backend-Driven UI (BDUI) — penambahan node baru dikendalikan langsung dari backend.",
        "AI Assistant Hub & Intent Analysis untuk memahami konteks percakapan personal maupun grup WhatsApp.",
        "Live Debugger untuk melacak eksekusi setiap node workflow secara real-time.",
      ],
      en: [
        "Interactive node-based canvas architected with Backend-Driven UI (BDUI) for zero-rebuild node schema deployment.",
        "AI Assistant Hub & Intent Analysis handling contextual reasoning across personal and group WhatsApp threads.",
        "Built-in Live Debugger tracing node execution states in real time.",
      ],
    },
    stack: [
      "Laravel",
      "Vue 3",
      "Backend-Driven UI (BDUI)",
      "Node-based Builder",
      "AI Assistant Hub",
      "Intent Analysis",
      "WhatsApp Integration",
    ],
    links: {},
    images: [
      "/assets/proyek/flowtomasi/1.webp",
      "/assets/proyek/flowtomasi/2.webp",
      "/assets/proyek/flowtomasi/3.webp",
      "/assets/proyek/flowtomasi/4.webp",
      "/assets/proyek/flowtomasi/5.webp",
    ],
  },
  {
    slug: "borneokita",
    title: "Borneo Kita — News Portal & SEO CMS",
    category: "web",
    featured: true,
    year: "2025 – 2026",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Redesign portal berita Kalimantan + Portal Redaksi & Editorial Studio dengan Asisten SEO Google News real-time dan Google Indexing API.",
      en: "Redesigned regional news portal + Editorial Studio CMS featuring real-time Google News SEO assistant and Google Indexing API.",
    },
    description: {
      id: "Sistem media digital terintegrasi untuk PT Borneo Tribun Digital Media yang terdiri dari situs pembaca publik borneokita.co.id dan Portal Redaksi back-office. Versi terbaru dilengkapi Editorial Studio dengan Asisten SEO Google News real-time (skor SEO, pratinjau Google SERP Mobile/Desktop, validasi panjang judul & meta), antrean kurasi editor, serta pengiriman otomatis ke Google Indexing API.",
      en: "An integrated digital publishing system for PT Borneo Tribun Digital Media combining the public news portal borneokita.co.id with a dedicated Editorial Portal CMS. The latest redesign introduces an Editorial Studio with real-time Google News SEO scoring, Mobile/Desktop Google SERP previews, editorial review queues, and direct Google Indexing API submission.",
    },
    highlights: {
      id: [
        "Arsitektur multi-site: portal pembaca publik dengan breaking ticker & kategori regional, terpisah dari Portal Redaksi internal.",
        "Editorial Studio dengan Asisten SEO Google News real-time, pratinjau Google SERP Mobile/Desktop, dan status indeks 100%.",
        "Dashboard SuperAdmin untuk analitik pertumbuhan publikasi, total tayangan, antrean review, dan peran penulis.",
      ],
      en: [
        "Multi-site architecture separating public readership portal (breaking ticker, regional sections) from the internal Editorial Portal.",
        "Editorial Studio with real-time Google News SEO Assistant, Mobile/Desktop SERP previews, and Google Indexing API integration.",
        "SuperAdmin analytics dashboard tracking published growth, readership views, editorial queues, and author roles.",
      ],
    },
    stack: [
      "Laravel",
      "MySQL",
      "Multi-Site CMS",
      "Google Indexing API",
      "Real-time SEO Analyzer",
      "Tailwind CSS",
    ],
    links: {
      web: "https://borneokita.co.id/",
    },
    images: [
      "/assets/proyek/borneokita/1.webp",
      "/assets/proyek/borneokita/2.webp",
      "/assets/proyek/borneokita/3.webp",
      "/assets/proyek/borneokita/4.webp",
      "/assets/proyek/borneokita/5.webp",
    ],
  },
  {
    slug: "zstowing",
    title: "Zero Seven Towing (ZSTowing)",
    category: "web",
    featured: true,
    year: "2025 – 2026",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Website profil & galeri armada 24 jam Zero Seven Towing (Pontianak & Ketapang) dengan visual rute peta, filter 60 dokumentasi, dan SEO lokal.",
      en: "24-hour towing service web profile for Pontianak & Ketapang with interactive Kalimantan route hero, 60-item fleet gallery, and local SEO.",
    },
    description: {
      id: "Redesign website resmi zstowing.com untuk jasa towing dan pengiriman kendaraan serta alat berat 24 jam di Kalimantan Barat hingga seluruh Indonesia. Menampilkan hero berlatar peta rute Pontianak–Ketapang, metrik pengiriman nyata (1.100+ pengiriman, 100.000+ km), halaman galeri 60 dokumentasi armada dengan filter kategori, dukungan bilingual ID/EN, dan optimasi SEO lokal.",
      en: "Redesigned official website zstowing.com for a 24-hour vehicle and heavy-equipment towing service operating across West Kalimantan and Indonesia. Features a Kalimantan route-map hero, delivery metrics (1,100+ trips, 100,000+ km), a filterable 60-photo fleet gallery, ID/EN language support, and local search SEO optimization.",
    },
    highlights: {
      id: [
        "Hero visual peta rute Pontianak–Ketapang disertai statistik armada dan CTA WhatsApp 24 jam.",
        "Galeri 60 dokumentasi armada dengan filter kategori (Kendaraan Premium, Alat Berat, Umum, Lainnya).",
        "Dioptimasi untuk pencarian lokal ('towing Ketapang', 'towing Kalbar') serta bilingual ID/EN.",
      ],
      en: [
        "Route-map hero between Pontianak and Ketapang paired with fleet statistics and 24-hour WhatsApp CTA.",
        "Filterable 60-photo fleet gallery (Premium Vehicles, Heavy Equipment, General, Others).",
        "Local SEO optimization ('towing Ketapang', 'towing Kalbar') with bilingual ID/EN switcher.",
      ],
    },
    stack: ["Laravel", "Tailwind CSS", "SEO Optimization", "Bilingual ID/EN"],
    links: {
      web: "https://zstowing.com/",
    },
    images: [
      "/assets/proyek/zstowing/1.webp",
      "/assets/proyek/zstowing/2.webp",
      "/assets/proyek/zstowing/3.webp",
      "/assets/proyek/zstowing/4.webp",
    ],
  },
  {
    slug: "rivies-bakery",
    title: "Rivies Bakery — Online Cake Store",
    category: "web",
    featured: true,
    year: "2025",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "E-commerce SPA untuk toko kue premium di Mojokerto dengan integrasi Payment Gateway (Midtrans), order WhatsApp, dan panel admin CMS.",
      en: "SPA e-commerce store for a premium bakery in Mojokerto featuring Midtrans payment gateway, WhatsApp ordering, and admin CMS.",
    },
    description: {
      id: "Website pemesanan online berbasis Single Page Application (SPA) untuk Rivies Bakery. Pelanggan dapat menjelajahi katalog kue, mengatur keranjang & alamat pengiriman, serta membayar melalui payment gateway terintegrasi (QRIS, Virtual Account, GoPay/ShopeePay) atau konfirmasi langsung via WhatsApp, lengkap dengan admin dashboard manajemen order dan konten multi-bahasa.",
      en: "A modern Single Page Application (SPA) online store for Rivies Bakery in Mojokerto. Customers browse cakes, manage carts and delivery addresses, and check out via integrated payment gateways (QRIS, Virtual Account, e-wallets) or directly over WhatsApp, backed by an admin dashboard for orders and multi-language homepage management.",
    },
    highlights: {
      id: [
        "Arsitektur SPA responsif (Laravel + Inertia.js + Vue 3 + Tailwind CSS) optimal di perangkat mobile & desktop.",
        "Checkout terintegrasi Payment Gateway (QRIS, VA, E-Wallet) dan pemesanan langsung via WhatsApp.",
        "Panel Admin lengkap untuk pelacakan status pesanan, katalog produk, dan CMS halaman utama.",
      ],
      en: [
        "Responsive SPA architecture (Laravel + Inertia.js + Vue 3 + Tailwind CSS) tailored for mobile shoppers.",
        "Integrated Payment Gateway (QRIS, Virtual Accounts, e-wallets) alongside direct WhatsApp checkout.",
        "Complete Admin Panel for order lifecycle tracking, catalog management, and homepage CMS.",
      ],
    },
    stack: [
      "Laravel",
      "Inertia.js",
      "Vue 3",
      "Tailwind CSS",
      "Payment Gateway",
      "WhatsApp Integration",
    ],
    links: {
      web: "https://riviesbakery.id/",
    },
    images: [
      "/assets/proyek/rivies/1.webp",
      "/assets/proyek/rivies/2.webp",
      "/assets/proyek/rivies/3.webp",
      "/assets/proyek/rivies/4.webp",
      "/assets/proyek/rivies/5.webp",
      "/assets/proyek/rivies/6.webp",
      "/assets/proyek/rivies/7.webp",
      "/assets/proyek/rivies/8.webp",
    ],
  },
  {
    slug: "koni-ketapang",
    title: "KONI Ketapang — Sports Committee Portal",
    category: "web",
    featured: false,
    year: "2025",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Portal resmi KONI Kabupaten Ketapang dengan kustomisasi tema warna dinamis, kalender kegiatan, surat digital, dan tanda tangan PDF ber-stempel QR.",
      en: "Official portal for KONI Ketapang with dynamic color theming, events calendar, digital mailing, and QR-stamped PDF verification.",
    },
    description: {
      id: "Website resmi Komite Olahraga Nasional Indonesia (KONI) Kabupaten Ketapang dibangun sebagai SPA dinamis dengan sistem administrasi menyeluruh. Fitur unggulannya mencakup kustomisasi skema warna tema dari dashboard, manajemen kalender kegiatan, surat-menyurat digital, serta penandatanganan dokumen PDF otomatis dengan stempel QR Code yang dapat dipindai publik untuk verifikasi keaslian.",
      en: "Official SPA web portal for the National Sports Committee (KONI) of Ketapang Regency with a comprehensive admin backend. Standout capabilities include dynamic dashboard color-theme customization, event calendar management, digital correspondence, and automated digital document signing that stamps scannable QR verification codes directly onto uploaded PDFs.",
    },
    highlights: {
      id: [
        "Penandatanganan & verifikasi dokumen digital: PDF otomatis diberi stempel QR Code dan halaman verifikasi keaslian online.",
        "Dynamic Color Settings & multi-bahasa sehingga admin dapat mengubah tema dan konten tanpa menyentuh kode.",
        "Kalender agenda olahraga, direktori cabang olahraga & anggota, serta modul surat-menyurat digital.",
      ],
      en: [
        "Digital document signing: automatically stamps uploaded PDFs with scannable QR codes linked to an online verification page.",
        "Dynamic theme color settings and multi-language dictionary managed directly from the admin panel.",
        "Integrated sports events calendar, branch/member directory, and digital email correspondence module.",
      ],
    },
    stack: [
      "Laravel",
      "Vue 3",
      "Tailwind CSS",
      "SPA",
      "QR PDF Verification",
      "Dynamic Theme",
    ],
    links: {
      web: "https://koniketapang.or.id/",
    },
    images: [
      "/assets/proyek/koni/1.webp",
      "/assets/proyek/koni/2.webp",
      "/assets/proyek/koni/3.webp",
      "/assets/proyek/koni/4.webp",
      "/assets/proyek/koni/5.webp",
      "/assets/proyek/koni/6.webp",
      "/assets/proyek/koni/7.webp",
      "/assets/proyek/koni/8.webp",
    ],
  },
  {
    slug: "attendance-app",
    title: "Attendance App — Face Recognition & Geofencing",
    category: "web",
    featured: false,
    year: "2024 – 2025",
    status: { id: "Berhak Cipta RI", en: "Patented (RI)" },
    role: { id: "Creator & Full Stack Engineer", en: "Creator & Full Stack Engineer" },
    summary: {
      id: "Aplikasi presensi PWA & SPA dengan face recognition (LBPH OpenCV), geofencing algoritma Haversine, dan web push notification (Hak Cipta EC002026004069).",
      en: "PWA & SPA attendance system powered by OpenCV LBPH face recognition, Haversine geofencing, and Web Push alerts (Copyright EC002026004069).",
    },
    description: {
      id: "Aplikasi presensi berbasis web (PWA & SPA) yang dikembangkan sebagai Tugas Akhir untuk PT Karunia Multifinance dan telah tercatat Hak Ciptanya di Kemenkumham RI (EC002026004069). Menggabungkan pengenalan wajah menggunakan algoritma Local Binary Pattern Histogram (LBPH / OpenCV) dengan validasi radius lokasi berbasis algoritma Haversine dan peta LeafletJS, serta notifikasi real-time menggunakan Web Push PHP.",
      en: "A Progressive Web App (PWA) & SPA attendance platform built as a thesis project for PT Karunia Multifinance and registered for Copyright Patent with the Indonesian Ministry of Law and Human Rights (EC002026004069). Combines OpenCV Local Binary Pattern Histogram (LBPH) face recognition with Haversine geofencing on LeafletJS maps and real-time Web Push notifications.",
    },
    highlights: {
      id: [
        "Terdaftar resmi Hak Cipta Kemenkumham RI Nomor EC002026004069 (masa berlaku seumur hidup).",
        "Validasi ganda: Face Recognition (OpenCV LBPH) + Geofencing radius kantor (algoritma Haversine & LeafletJS).",
        "Panel admin FilamentPHP, interaksi Livewire, dan notifikasi real-time via Web Push PHP.",
      ],
      en: [
        "Officially registered Copyright Patent EC002026004069 (Lifetime Validity) by Ministry of Law & Human Rights RI.",
        "Dual verification combining OpenCV LBPH Face Recognition and Haversine geofencing via LeafletJS.",
        "Admin panel built with FilamentPHP, Livewire reactivity, and real-time Web Push alerts.",
      ],
    },
    stack: [
      "Laravel",
      "Livewire",
      "FilamentPHP",
      "OpenCV (LBPH)",
      "Haversine Geofencing",
      "LeafletJS",
      "Web Push PHP",
      "Tailwind CSS",
    ],
    links: {
      web: "https://demo-attendance-app.sweetsya.id/",
    },
    images: [
      "/assets/proyek/attendance-app/1.webp",
      "/assets/proyek/attendance-app/2.webp",
      "/assets/proyek/attendance-app/3.webp",
      "/assets/proyek/attendance-app/4.webp",
      "/assets/proyek/attendance-app/5.webp",
      "/assets/proyek/attendance-app/6.webp",
    ],
  },
  {
    slug: "nusantara-cert",
    title: "Nusantara Cert.",
    category: "web",
    featured: false,
    year: "2024",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Company profile & sistem manajemen sertifikat profesional dilengkapi generate dan pemindaian QR Code untuk validasi keaslian online.",
      en: "Corporate profile and certificate management system with automated QR Code generation and live online verification scanning.",
    },
    description: {
      id: "Platform company profile profesional nusantaracert.com yang dilengkapi panel admin khusus manajemen data sertifikat dan fitur generate QR Code otomatis. Pemegang atau verifikator sertifikat dapat memindai QR Code langsung di browser (html5-qrcode) untuk memvalidasi status sertifikat secara real-time.",
      en: "Professional corporate website nusantaracert.com equipped with an admin system for managing certificate records and generating QR codes automatically. Verifiers can scan certificates directly in-browser via html5-qrcode for instant online authenticity checks.",
    },
    highlights: {
      id: [
        "Admin panel CRUD sertifikat dengan generate QR Code otomatis (QRCode.js).",
        "Halaman validasi publik dilengkapi pemindai QR berbasis kamera browser (html5-qrcode).",
      ],
      en: [
        "Certificate admin management with automatic QR Code generation (QRCode.js).",
        "Public verification portal with built-in camera QR scanner (html5-qrcode).",
      ],
    },
    stack: ["Laravel", "MySQL", "html5-qrcode", "QRCode.js"],
    links: {
      web: "https://nusantaracert.com/",
    },
    images: [
      "/assets/proyek/nusantara/1.webp",
      "/assets/proyek/nusantara/2.webp",
      "/assets/proyek/nusantara/3.webp",
    ],
  },
  {
    slug: "iwash-indonesia",
    title: "iWash Indonesia — Scheduling System",
    category: "web",
    featured: false,
    year: "2024",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Sistem penjadwalan, alokasi teknisi, dan administrasi jasa cuci panggilan dengan Web Push Notification real-time.",
      en: "Dispatch scheduling, worker allocation, and administration platform for on-demand cleaning services with Web Push alerts.",
    },
    description: {
      id: "Aplikasi web penjadwalan dan administrasi operasional untuk iWash Indonesia (jasa cuci sofa, kursi mobil, dan kasur panggilan). Mengelola data pelanggan, jadwal kunjungan, pembagian petugas lapangan, serta mengirimkan notifikasi jadwal secara real-time berbasis PHP WebPush.",
      en: "Custom operational scheduling and administration web app for iWash Indonesia (on-site sofa, car seat, and mattress cleaning). Manages client records, booking slots, field worker dispatch, and delivers real-time schedule notifications via PHP WebPush.",
    },
    highlights: {
      id: [
        "Manajemen jadwal kunjungan, alokasi petugas lapangan, dan pencatatan riwayat pelanggan.",
        "Notifikasi jadwal otomatis real-time ke perangkat teknisi menggunakan PHP WebPush.",
      ],
      en: [
        "Booking slot scheduling, field worker allocation, and structured client records.",
        "Real-time schedule push alerts delivered to operational staff via PHP WebPush.",
      ],
    },
    stack: ["Laravel", "Bootstrap 5", "MySQL", "PHP WebPush"],
    links: {
      web: "https://jadwal.iwash-indonesia.id/",
    },
    images: [
      "/assets/proyek/iwash/1.webp",
      "/assets/proyek/iwash/2.webp",
      "/assets/proyek/iwash/3.webp",
      "/assets/proyek/iwash/4.webp",
      "/assets/proyek/iwash/5.webp",
    ],
  },
  {
    slug: "karunia-multifinance",
    title: "Karunia Multifinance — Corporate Web",
    category: "web",
    featured: false,
    year: "2024",
    status: { id: "Live Production", en: "Live Production" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Website company profile resmi PT Karunia Multifinance dengan dukungan multi-bahasa (ID/EN) dan admin panel CMS dinamis.",
      en: "Official bilingual (ID/EN) corporate website for PT Karunia Multifinance with dynamic content management admin panel.",
    },
    description: {
      id: "Website company profile resmi karuniamultifinance.com dibangun menggunakan CodeIgniter 4, Alpine.js, dan Quill.js. Mendukung penuh Bahasa Indonesia & Inggris serta dilengkapi panel admin agar tim internal dapat memperbarui konten halaman, berita, dan informasi layanan secara dinamis.",
      en: "Official corporate web portal karuniamultifinance.com built with CodeIgniter 4, Alpine.js, and Quill.js. Supports full Indonesian and English localization with a dynamic admin CMS enabling internal teams to manage pages and publications.",
    },
    highlights: {
      id: [
        "Dukungan penuh multi-bahasa (ID & EN) pada halaman publik maupun editor CMS.",
        "Rich-text editor QuillJS dan interaktivitas ringan AlpineJS di atas CodeIgniter 4.",
      ],
      en: [
        "Full bilingual support (Indonesian & English) across public views and admin CMS.",
        "Rich-text publishing with QuillJS and lightweight interactivity powered by AlpineJS on CodeIgniter 4.",
      ],
    },
    stack: ["CodeIgniter 4", "Alpine.js", "QuillJS", "Multi-Language", "MySQL"],
    links: {
      web: "https://karuniamultifinance.com/",
    },
    images: [
      "/assets/proyek/kmf/1.webp",
      "/assets/proyek/kmf/2.webp",
      "/assets/proyek/kmf/3.webp",
      "/assets/proyek/kmf/4.webp",
      "/assets/proyek/kmf/5.webp",
    ],
  },
  {
    slug: "slik-reader",
    title: "SLIK OJK Automated PDF Reader",
    category: "iot",
    featured: false,
    year: "2024 – 2025",
    status: { id: "Internal Enterprise", en: "Internal Enterprise" },
    role: { id: "Full Stack Engineer", en: "Full Stack Engineer" },
    summary: {
      id: "Sistem microservice Laravel + Python (PyMuPDF) untuk ekstraksi dan rekap otomatis dokumen kredit SLIK OJK bagi tim analis kredit.",
      en: "Laravel + Python (PyMuPDF) microservice automating OJK SLIK credit report PDF extraction and summarization for credit analysts.",
    },
    description: {
      id: "Aplikasi internal PT Karunia Multifinance untuk mempercepat analisis kredit. Pengguna cukup mengunggah berkas PDF SLIK OJK, lalu backend Laravel memicu layanan parsing Python berbasis PyMuPDF untuk mengekstrak dan merekap seluruh fasilitas kredit secara otomatis dengan akurasi tinggi.",
      en: "Internal enterprise tool built for PT Karunia Multifinance to streamline credit analysis. Analysts upload OJK SLIK PDF documents and the Laravel backend orchestrates a Python PyMuPDF extraction service to automatically parse and summarize all credit records accurately.",
    },
    highlights: {
      id: [
        "Arsitektur microservice yang menjembatani Laravel dengan skrip ekstraksi PDF Python (PyMuPDF).",
        "Memangkas waktu rekap manual laporan kredit SLIK OJK dan meminimalkan human error.",
      ],
      en: [
        "Microservice architecture bridging Laravel with a Python PyMuPDF document-parsing engine.",
        "Dramatically reduced manual OJK SLIK credit-report recapitulation time and input errors.",
      ],
    },
    stack: ["Laravel", "Python", "PyMuPDF", "Microservice", "PDF Parsing"],
    links: {},
    images: [
      "/assets/proyek/slik/1.webp",
      "/assets/proyek/slik/2.webp",
      "/assets/proyek/slik/3.webp",
      "/assets/proyek/slik/4.webp",
    ],
  },
  {
    slug: "esp32-monitor",
    title: "ESP32 PC Monitoring Dashboard",
    category: "iot",
    featured: false,
    year: "2025",
    status: { id: "Open Source", en: "Open Source" },
    role: { id: "Hardware & Software Builder", en: "Hardware & Software Builder" },
    summary: {
      id: "Hardware monitor PC berbasis ESP32 + layar TFT menampilkan metrik CPU, GPU, RAM, dan suhu real-time melalui Serial atau Bluetooth.",
      en: "ESP32 + TFT hardware PC monitor displaying real-time CPU, GPU, RAM, and temperature telemetry over Serial or Bluetooth.",
    },
    description: {
      id: "Proyek IoT/hardware open-source yang memanfaatkan mikrokontroler ESP32 dan layar TFT mini (TFT_eSPI) untuk menampilkan statistik performa PC secara real-time. Berkomunikasi dengan skrip pendamping Python (psutil / OpenHardwareMonitor) di PC via koneksi Serial USB maupun Bluetooth.",
      en: "An open-source IoT hardware project using an ESP32 microcontroller and mini TFT screen (TFT_eSPI) to render live PC telemetry. Paired with a companion Python 3 desktop daemon (psutil / OpenHardwareMonitor) streaming CPU, GPU, RAM, and thermal metrics over USB Serial or Bluetooth.",
    },
    highlights: {
      id: [
        "Firmware C++ Arduino di ESP32 menggunakan library TFT_eSPI untuk rendering UI telemetri mulus.",
        "Skrip desktop Python 3 membaca metrik sistem (psutil / OpenHardwareMonitor) dan mengirim via Serial/Bluetooth.",
      ],
      en: [
        "Arduino C++ firmware on ESP32 driving smooth telemetry gauges via TFT_eSPI.",
        "Companion Python 3 daemon gathering live hardware metrics (psutil / OpenHardwareMonitor) over Serial or Bluetooth.",
      ],
    },
    stack: [
      "ESP32",
      "Arduino (C++)",
      "TFT_eSPI",
      "Python 3",
      "psutil",
      "Serial & Bluetooth",
    ],
    links: {
      github: "https://github.com/SweetSya/esp32-monitoring-pc",
    },
    images: [
      "/assets/proyek/esp32monitor/1.webp",
      "/assets/proyek/esp32monitor/2.webp",
      "/assets/proyek/esp32monitor/3.webp",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  const prevIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;
  return {
    prev: projects[prevIndex],
    next: projects[nextIndex],
  };
}
