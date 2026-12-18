/**
 * @Author: rogue-dev-studio
 * @Date: 2026-09-26 13:41:00
 * @Last Modified by: rogue-dev-studio
 * @Last Modified time: 2026-09-26 13:41:00
 */
(function (global) {
    'use strict';

    const STORAGE_KEY = 'site-lang';

    const PACKS = {
        id: {
            langHeading: 'Bahasa',
            browseHeading: 'Jelajah',
            storeHeading: 'Toko',
            studioHeading: 'Studio',
            supportHeading: 'Dukung',
            navProjects: 'Karya',
            navCommission: 'Commission',
            navToolkit: 'Toolkit',
            navTools: 'Tools',
            navAssets: 'Assets',
            navLab: 'Lab',
            navCv: 'CV',
            navGallery: 'Galeri 3D',
            navHome: 'Beranda',
            navContact: 'Kontak',
            navConnect: 'Connect',
            navMenu: 'Menu',
            navClose: 'Tutup',
            navMenuAria: 'Buka menu',
            langSwitchAria: 'Pilih bahasa',
            heroStatusOpen: 'Open Commission',
            heroTagline: 'Website, aplikasi web, sistem bisnis, custom 3D & karakter, hingga tools otomasi & AI — dibangun rapi untuk klien di Indonesia dan internasional.',
            heroAvailable: 'Remote Global (UTC+7) · ID & EN · Respon ≤ 24 jam',
            heroCtaWork: 'Lihat Karya',
            heroCtaCommission: 'Lihat Commission & Harga',
            heroCtaTalk: 'Mulai Proyek',
            aboutTitle: 'Tentang Saya',
            aboutP1: 'Saya <strong>Aris Hadisopiyan</strong> dari Rogue Developer. Berpengalaman <strong>4+ tahun</strong> membangun sistem produksi enterprise (SIMRS, bridging API BPJS &amp; SATUSEHAT, Laravel/Yii, PostgreSQL, Docker) — kini membuka commission global untuk aplikasi web, sistem informasi, hingga solusi kustom.',
            aboutP2: 'Di luar rekayasa software, saya memproduksi model &amp; karakter 3D (Blender, Three.js/WebGL), visual stock, serta toolkit otomasi &amp; AI agent untuk tim maupun kreator.',
            statYearsNum: '4+ Thn',
            statYearsLabel: 'Pengalaman Produksi',
            statScopeNum: 'All-in-One',
            statScopeLabel: 'Web · 3D · AI Tools',
            statRemoteNum: 'UTC+7',
            statRemoteLabel: 'Remote Global · EN / ID',
            skillWeb: 'Website & Landing',
            skillApp: 'Aplikasi Web & SaaS',
            skillInfo: 'Sistem & Integrasi API',
            skill3d: 'Custom 3D & Karakter',
            skillAi: 'AI Agents & Otomasi',
            skillStock: 'Stock & WebGL Tools',
            servicesTitle: 'Layanan & Open Commission',
            servicesLead: 'Semua lini keahlian dibuka untuk commission global — mulai dari website bisnis, aplikasi web, sistem operasional, custom 3D & karakter, hingga workflow AI & tools kreator.',
            svcCta: 'Ajukan Commission →',
            svcWebTitle: 'Website & Landing Bisnis',
            svcWebDesc: 'Company profile, halaman produk, atau landing page konversi tinggi — responsif, cepat, SEO-ready, dan multi-bahasa.',
            svcWebPrice: 'Mulai Rp5 jt',
            svcWebTime: '1–2 minggu',
            svcAppTitle: 'Aplikasi Web & MVP SaaS',
            svcAppDesc: 'Aplikasi web full-stack, dashboard internal, portal klien, hingga produk SaaS tahap awal yang siap tumbuh.',
            svcAppPrice: 'Mulai Rp10 jt',
            svcAppTime: '3–6 minggu',
            svcSysTitle: 'Sistem Bisnis & Integrasi API',
            svcSysDesc: 'Sistem antrian, klinik, rental, inventaris, hingga bridging API pihak ketiga, payment gateway, dan deployment Docker.',
            svcSysPrice: 'Mulai Rp15 jt',
            svcSysTime: '4–8 minggu',
            svcAssetTitle: 'Custom 3D, Karakter & Stock',
            svcAssetDesc: 'Menerima commission model 3D, prop, dan karakter siap game/WebGL — atau akses aset & tool studio siap pakai tanpa bangun dari nol.',
            svcAssetPrice: 'Mulai Rp2,5 jt',
            svcAssetTime: '3–14 hari',
            linkCharStudio: 'Rogue Character Studio →',
            linkLab: 'Buka Lab →',
            linkGallery: 'Buka galeri 3D →',
            linkTurbo: 'Buka TurboSquid →',
            linkShutter: 'Buka Shutterstock →',
            svcAiTitle: 'AI Agents, Otomasi & Custom Tools',
            svcAiDesc: 'Perancangan custom skill/MCP server, workflow AI agent terstruktur, otomasi operasional, dan web tools khusus kreator/bisnis.',
            svcAiPrice: 'Mulai Rp5 jt',
            svcAiTime: '1–3 minggu',
            priceSignal: 'Commission dimulai dari <strong>Rp2.500.000</strong> (aset/karakter 3D) dan <strong>Rp5.000.000</strong> (web, app &amp; tools), menyesuaikan kompleksitas. Pembayaran via Transfer Bank Indonesia, Wise, atau PayPal. Diskusi scope awal gratis.',
            procTitle: 'Alur Commission',
            proc1Title: '01 · Brief & Scope',
            proc1Desc: 'Kirim kebutuhan, target waktu, dan referensi. Scope & estimasi biaya disepakati di awal tanpa biaya tersembunyi.',
            proc2Title: '02 · Proposal & DP',
            proc2Desc: 'Jadwal milestone, daftar deliverable, dan pembayaran DP disetujui sebelum pengerjaan dimulai.',
            proc3Title: '03 · Progres & Preview',
            proc3Desc: 'Update berkala via staging link, video demo, atau preview 3D agar revisi terarah sejak awal.',
            proc4Title: '04 · Handover & Garansi',
            proc4Desc: 'Serah terima source code / file master, panduan pemakaian, plus masa garansi perbaikan bug.',
            termsTitle: 'Ketentuan Singkat (Commission ToS)',
            termsPayTitle: 'Skema Pembayaran',
            termsPayDesc: 'Standar 40% DP · 30% milestone tengah · 30% sebelum serah terima final (proyek singkat 50%/50%). Mendukung Transfer Bank (IDR), Wise, dan PayPal.',
            termsRevTitle: 'Revisi Terstruktur',
            termsRevDesc: 'Termasuk 2 putaran revisi per milestone sesuai scope awal. Perubahan fitur besar di luar kesepakatan dihitung sebagai add-on transparan.',
            termsIpTitle: 'Hak Milik & Source File',
            termsIpDesc: 'Setelah pelunasan, 100% hak penggunaan komersial, repository/source code, atau file 3D (.glb/.blend/.fbx) menjadi milik klien.',
            termsSupportTitle: 'Garansi & Di Luar Paket',
            termsSupportDesc: 'Gratis perbaikan bug 14–30 hari pasca-rilis. Biaya domain, VPS/cloud hosting, serta lisensi API berbayar pihak ketiga ditanggung klien.',
            faqTitle: 'Pertanyaan Umum (FAQ)',
            faq1Q: 'Layanan commission apa saja yang sedang dibuka?',
            faq1A: 'Semua lini keahlian di atas terbuka: Website & Landing Page, Aplikasi Web/SaaS, Sistem Informasi & Integrasi API, Custom 3D/Karakter & Aset WebGL, serta AI Agents, MCP server, dan otomasi tools.',
            faq2Q: 'Apakah menerima klien dari luar Indonesia?',
            faq2A: 'Ya. Komunikasi tersedia dalam Bahasa Inggris maupun Indonesia secara asinkron (email/chat) dan call terjadwal lintas zona waktu (basis UTC+7). Pembayaran internasional mendukung Wise dan PayPal.',
            faq3Q: 'Bagaimana jika saya belum punya desain UI atau spesifikasi teknis yang matang?',
            faq3A: 'Tidak masalah. Ceritakan alur bisnis atau referensi yang Anda sukai — saya bantu merumuskan wireframe, struktur data, dan arsitektur sebelum masuk ke tahap development.',
            faq4Q: 'Apakah source code dan aset 3D diberikan penuh setelah selesai?',
            faq4A: 'Ya. Setelah pembayaran lunas, seluruh source code, dokumen setup/Docker, maupun file sumber 3D diserahkan penuh ke klien tanpa biaya royalti lanjutan.',
            faq5Q: 'Bisakah kontrak memakai NDA atau skema white-label untuk agensi?',
            faq5A: 'Bisa. Saya terbuka bekerja langsung dengan pemilik bisnis maupun sebagai mitra white-label untuk agensi/studio lain dengan perjanjian kerahasiaan (NDA).',
            faq6Q: 'Berapa lama estimasi respon setelah mengirim brief?',
            faq6A: 'Setiap brief commission dibalas maksimal dalam 1×24 jam kerja dengan pertanyaan lanjutan atau estimasi awal.',
            projectsTitle: 'Karya',
            projectsLead: 'Sistem digital untuk bisnis — dengan spek kebutuhan, tantangan, dan hasil yang jelas.',
            commissionSimilar: 'Pesan serupa →',
            toolkitTitle: 'Toolkit',
            toolkitLead: 'Peralatan terbuka untuk coding assistant — edisi penuh dan edisi Programmer.',
            toolsTitle: 'Tools',
            toolsLead: 'Kumpulan tools untuk kreator karakter 3D, microstock, desainer, dan YouTube — mulai dari Rogue Character Studio, cek deteksi AI, perbaikan file, generator aset multi-format, hingga SEO & metadata.',
            linkAllTools: 'Buka semua Tools di Linktree →',
            openTool: 'Akses Tools →',
            linkAssetStore: 'Buka Rogue Asset Store →',
            linkMoreGithub: 'Proyek lainnya di GitHub →',
            connectTitle: 'Mari Berkolaborasi',
            connectLead: 'Siap mulai proyek baru? Ceritakan kebutuhan Anda lewat halaman kontak.',
            connectCta: 'Buka halaman kontak',
            connectSponsor: '<a href="https://github.com/sponsors/rogue-dev-studio" target="_blank" rel="noopener noreferrer">Sponsor di GitHub</a> · <a href="https://www.patreon.com/c/roguedevstudio" target="_blank" rel="noopener noreferrer">Patreon</a> — dukung eksperimen open source &amp; aset digital.',
            marketTitle: 'Toko Aset',
            marketDesc: 'Aset 3D, game, dan stock siap unduh:',
            marketGallery: 'Galeri 3D',
            footerBrand: 'Website, SaaS, dan sistem untuk bisnis — plus aset 3D & stock siap pakai.',
            sponsorsAria: 'Tautan sponsor',
            loadingWork: 'Memuat karya…',
            loadingToolkit: 'Memuat toolkit…',
            labelFor: 'Untuk:',
            labelChallenge: 'Tantangan:',
            labelSolution: 'Solusi:',
            labelResult: 'Hasil:',
            labelNeeds: 'Kebutuhan:',
            labelStack: 'Stack:',
            openLink: 'Buka →',
            openGithub: 'Buka di GitHub →',
            fallbackProject: 'Proyek portfolio.',
            fallbackAgents: 'Katalog AI agents Rogue Developer.',
            categoryDigital: 'Sistem Digital',
            q0: 'Januari–Maret',
            q1: 'April–Juni',
            q2: 'Juli–September',
            q3: 'Oktober–Desember',
            contactEyebrow: 'Rogue Developer · Kontak',
            contactTitle: 'Mari Berkolaborasi',
            contactLead: 'Ceritakan kebutuhan proyek Anda. Saya akan membalas ke email yang Anda cantumkan.',
            labelName: 'Nama',
            labelEmail: 'Email Anda',
            labelNeed: 'Kebutuhan',
            labelBudget: 'Budget',
            labelTimeline: 'Timeline',
            needPlaceholder: 'Contoh: landing bisnis, SaaS ringan, sistem informasi...',
            budgetPlaceholder: 'Pilih kisaran',
            budgetA: 'Rp5–10 jt',
            budgetB: 'Rp10–25 jt',
            budgetC: 'Rp25 jt+',
            budgetD: 'Belum pasti / diskusi dulu',
            timelinePlaceholder: 'Pilih target',
            timelineA: '1–4 minggu',
            timelineB: '1–2 bulan',
            timelineC: 'Fleksibel',
            captchaCheck: 'Saya bukan robot',
            captchaRetry: 'Ulangi',
            contactSubmit: 'Kirim Pesan',
            msgInvalid: 'Lengkapi semua field yang wajib diisi.',
            msgCaptcha: 'Masukkan bola ke keranjang dulu sebelum mengirim.',
            msgBlocked: 'Tidak dapat mengirim. Muat ulang halaman dan coba lagi.',
            msgReady: 'Siap dikirim — aplikasi email Anda akan terbuka.',
            msgNoWebgl: 'Gagal memuat library 3D. Cek koneksi internet, lalu muat ulang halaman.',
            msgMiss: 'Meleset — bola baru siap sebentar.'
        },
        en: {
            langHeading: 'Language',
            browseHeading: 'Browse',
            storeHeading: 'Store',
            studioHeading: 'Studio',
            supportHeading: 'Support',
            navProjects: 'Work',
            navCommission: 'Commission',
            navToolkit: 'Toolkit',
            navTools: 'Tools',
            navAssets: 'Assets',
            navLab: 'Lab',
            navCv: 'CV',
            navGallery: '3D Gallery',
            navHome: 'Home',
            navContact: 'Contact',
            navConnect: 'Connect',
            navMenu: 'Menu',
            navClose: 'Close',
            navMenuAria: 'Open menu',
            langSwitchAria: 'Select language',
            heroStatusOpen: 'Open for Commissions',
            heroTagline: 'Websites, web apps, business systems, custom 3D & characters, plus AI & creator tools — built cleanly for global clients.',
            heroAvailable: 'Worldwide Remote (UTC+7) · EN & ID · Reply within 24h',
            heroCtaWork: 'View Work',
            heroCtaCommission: 'Commissions & Rates',
            heroCtaTalk: 'Start a Commission',
            aboutTitle: 'About',
            aboutP1: 'I am <strong>Aris Hadisopiyan</strong> of Rogue Developer. With <strong>4+ years</strong> of production engineering experience (enterprise healthcare/SIMRS, national API bridging, Laravel/Yii, PostgreSQL, Docker), I take on global commissions for web apps, business systems, and custom software.',
            aboutP2: 'Alongside software engineering, I build custom 3D models &amp; characters (Blender, Three.js/WebGL), visual stock, and AI agent toolkits &amp; creator automation tools.',
            statYearsNum: '4+ Yrs',
            statYearsLabel: 'Production Engineering',
            statScopeNum: 'All-in-One',
            statScopeLabel: 'Web · 3D · AI Tools',
            statRemoteNum: 'UTC+7',
            statRemoteLabel: 'Worldwide Remote · EN / ID',
            skillWeb: 'Website & Landing',
            skillApp: 'Web Apps & SaaS',
            skillInfo: 'Systems & API Bridging',
            skill3d: 'Custom 3D & Characters',
            skillAi: 'AI Agents & Automation',
            skillStock: 'Stock & WebGL Tools',
            servicesTitle: 'Services & Open Commissions',
            servicesLead: 'All capabilities are open for worldwide commission — spanning business websites, web apps, operational systems, custom 3D & characters, and AI workflows & creator tools.',
            svcCta: 'Request Commission →',
            svcWebTitle: 'Business Website & Landing',
            svcWebDesc: 'Company profiles, product launches, and high-converting landing pages — fast, responsive, SEO-ready, and bilingual.',
            svcWebPrice: 'From $350',
            svcWebTime: '1–2 weeks',
            svcAppTitle: 'Web Applications & SaaS MVPs',
            svcAppDesc: 'Full-stack web apps, internal dashboards, client portals, and early-stage SaaS products built to scale.',
            svcAppPrice: 'From $700',
            svcAppTime: '3–6 weeks',
            svcSysTitle: 'Business Systems & API Integration',
            svcSysDesc: 'Queue, clinic, rental, and inventory platforms — including third-party API bridging, payment gateways, and Docker deployment.',
            svcSysPrice: 'From $1,000',
            svcSysTime: '4–8 weeks',
            svcAssetTitle: 'Custom 3D, Characters & Stock',
            svcAssetDesc: 'Available for custom 3D models, props, and game/WebGL-ready characters — or browse ready-to-use studio assets and tools.',
            svcAssetPrice: 'From $150',
            svcAssetTime: '3–14 days',
            linkCharStudio: 'Rogue Character Studio →',
            linkLab: 'Open Lab →',
            linkGallery: 'Open 3D gallery →',
            linkTurbo: 'Open TurboSquid →',
            linkShutter: 'Open Shutterstock →',
            svcAiTitle: 'AI Agents, Automation & Custom Tools',
            svcAiDesc: 'Custom skills/MCP servers, structured AI agent workflows, operational automation, and browser tools for creators or teams.',
            svcAiPrice: 'From $350',
            svcAiTime: '1–3 weeks',
            priceSignal: 'Commissions start from <strong>$150</strong> (3D assets &amp; characters) and <strong>$350</strong> (web, apps &amp; tools), scaled to scope. International payments via Wise, PayPal, or SWIFT bank transfer. Free intro scoping.',
            procTitle: 'Commission Workflow',
            proc1Title: '01 · Brief & Scope',
            proc1Desc: 'Share your goals, timeline, and references. We align on clear deliverables and a fixed quote upfront.',
            proc2Title: '02 · Proposal & Deposit',
            proc2Desc: 'Milestone schedule, deliverables list, and initial deposit are confirmed before work begins.',
            proc3Title: '03 · Milestone Previews',
            proc3Desc: 'Regular updates via staging links, demo videos, or 3D previews so feedback stays fast and focused.',
            proc4Title: '04 · Handover & Warranty',
            proc4Desc: 'Full handover of source code or master files, setup guide, plus a post-launch bug-fix warranty.',
            termsTitle: 'Commission Terms (ToS)',
            termsPayTitle: 'Payment Schedule',
            termsPayDesc: 'Standard 40% deposit · 30% mid-milestone · 30% prior to final handover (50%/50% for short builds). Accepts Wise, PayPal, and Bank Transfer (IDR/USD).',
            termsRevTitle: 'Structured Revisions',
            termsRevDesc: 'Includes 2 revision rounds per milestone within the agreed scope. Major feature additions are quoted transparently as add-ons.',
            termsIpTitle: 'Ownership & Source Files',
            termsIpDesc: 'Upon final payment, 100% commercial rights, repository/source code, or 3D master files (.glb/.blend/.fbx) transfer to the client.',
            termsSupportTitle: 'Warranty & Exclusions',
            termsSupportDesc: '14–30 days free post-delivery bug fixes. Domains, VPS/cloud hosting, and paid third-party API fees remain client-owned.',
            faqTitle: 'Frequently Asked Questions',
            faq1Q: 'Which commission categories are currently open?',
            faq1A: 'All listed categories are open: Business Websites & Landings, Web Apps/SaaS MVPs, Information Systems & API Integration, Custom 3D/Characters & WebGL Assets, plus AI Agents, MCP servers, and custom creator tools.',
            faq2Q: 'Do you work with international clients outside Indonesia?',
            faq2A: 'Yes. Communication is available in English or Indonesian via async updates and scheduled calls across time zones (based in UTC+7). International payments are accepted via Wise and PayPal.',
            faq3Q: 'What if I do not have finalized UI designs or technical specs yet?',
            faq3A: 'No problem. Share your workflow, business goal, or reference links — I help shape the wireframe, data model, and architecture before development starts.',
            faq4Q: 'Will I receive full source code and 3D source files?',
            faq4A: 'Yes. After final payment, you receive full repository access, Docker/setup documentation, or 3D master files with full commercial ownership and zero ongoing royalties.',
            faq5Q: 'Are NDAs or white-label agency partnerships supported?',
            faq5A: 'Yes. I work both directly with founders/businesses and as a white-label engineering or 3D partner for agencies under NDA.',
            faq6Q: 'How fast do you respond to a commission inquiry?',
            faq6A: 'Every commission brief receives a response within 24 business hours with clarifying questions or an initial estimate.',
            projectsTitle: 'Work',
            projectsLead: 'Digital systems for business — with clear needs, challenges, and outcomes.',
            commissionSimilar: 'Commission similar →',
            toolkitTitle: 'Toolkit',
            toolkitLead: 'Open tooling for coding assistants — full edition and Programmer edition.',
            toolsTitle: 'Tools',
            toolsLead: 'Creator tools for 3D character creation, microstock, designers, and YouTube — including Rogue Character Studio, AI detection checks, file repair, multi-format asset generation, and SEO/metadata.',
            linkAllTools: 'Open all Tools on Linktree →',
            openTool: 'Open Tool →',
            linkAssetStore: 'Open Rogue Asset Store →',
            linkMoreGithub: 'More projects on GitHub →',
            connectTitle: 'Let\'s Collaborate',
            connectLead: 'Ready to start a new project? Tell us what you need on the contact page.',
            connectCta: 'Open contact page',
            connectSponsor: '<a href="https://github.com/sponsors/rogue-dev-studio" target="_blank" rel="noopener noreferrer">Sponsor on GitHub</a> · <a href="https://www.patreon.com/c/roguedevstudio" target="_blank" rel="noopener noreferrer">Patreon</a> — support open-source experiments &amp; digital assets.',
            marketTitle: 'Asset Store',
            marketDesc: '3D assets, games, and stock ready to download:',
            marketGallery: '3D Gallery',
            footerBrand: 'Websites, SaaS, and business systems — plus ready-to-use 3D assets & stock.',
            sponsorsAria: 'Sponsor links',
            loadingWork: 'Loading work…',
            loadingToolkit: 'Loading toolkit…',
            labelFor: 'For:',
            labelChallenge: 'Challenge:',
            labelSolution: 'Solution:',
            labelResult: 'Outcome:',
            labelNeeds: 'Needs:',
            labelStack: 'Stack:',
            openLink: 'Open →',
            openGithub: 'Open on GitHub →',
            fallbackProject: 'Portfolio project.',
            fallbackAgents: 'Rogue Developer AI agents catalog.',
            categoryDigital: 'Digital System',
            q0: 'January–March',
            q1: 'April–June',
            q2: 'July–September',
            q3: 'October–December',
            contactEyebrow: 'Rogue Developer · Contact',
            contactTitle: 'Let\'s Collaborate',
            contactLead: 'Tell us what you need. I will reply to the email you provide.',
            labelName: 'Name',
            labelEmail: 'Your email',
            labelNeed: 'What you need',
            labelBudget: 'Budget',
            labelTimeline: 'Timeline',
            needPlaceholder: 'e.g. business landing, light SaaS, information system...',
            budgetPlaceholder: 'Choose a range',
            budgetA: '$350–$700',
            budgetB: '$700–$1,800',
            budgetC: '$1,800+',
            budgetD: 'Not sure / discuss first',
            timelinePlaceholder: 'Choose a target',
            timelineA: '1–4 weeks',
            timelineB: '1–2 months',
            timelineC: 'Flexible',
            captchaCheck: 'I am not a robot',
            captchaRetry: 'Retry',
            contactSubmit: 'Send Message',
            msgInvalid: 'Please fill in all required fields.',
            msgCaptcha: 'Score a basket first before sending.',
            msgBlocked: 'Unable to send. Reload the page and try again.',
            msgReady: 'Ready to send — your email app will open.',
            msgNoWebgl: 'Failed to load the 3D library. Check your connection, then reload.',
            msgMiss: 'Miss — a new ball is ready shortly.'
        }
    };

    function normalize(lang) {
        return lang === 'en' ? 'en' : 'id';
    }

    function getLang() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'id' || saved === 'en') return saved;
        } catch (e) { /* ignore */ }
        try {
            const navLang = String(
                (Array.isArray(navigator.languages) && navigator.languages[0]) || navigator.language || ''
            ).toLowerCase();
            if (navLang && !navLang.startsWith('id')) return 'en';
        } catch (e) { /* ignore */ }
        return 'id';
    }

    function setLang(lang) {
        const next = normalize(lang);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch (e) { /* ignore */ }
        return next;
    }

    function t(key, lang) {
        const pack = PACKS[normalize(lang || getLang())] || PACKS.id;
        return pack[key] != null ? pack[key] : (PACKS.id[key] || key);
    }

    function availabilityLabel(lang) {
        const L = normalize(lang || getLang());
        const now = new Date();
        const year = now.getFullYear();
        const quarter = Math.floor(now.getMonth() / 3);
        return `${t('q' + quarter, L)} ${year}`;
    }

    function apply(lang, opts) {
        const silent = opts && opts.silent;
        const L = normalize(lang || getLang());
        const pack = PACKS[L] || PACKS.id;
        document.documentElement.lang = L;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key && pack[key] != null) el.textContent = pack[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (key && pack[key] != null) el.innerHTML = pack[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key && pack[key] != null) el.setAttribute('placeholder', pack[key]);
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (key && pack[key] != null) el.setAttribute('aria-label', pack[key]);
        });

        document.querySelectorAll('.availability-label').forEach((el) => {
            el.textContent = availabilityLabel(L);
        });

        document.querySelectorAll('[data-site-lang]').forEach((sel) => {
            if (sel.value !== L) sel.value = L;
        });

        document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
            const active = btn.getAttribute('data-lang-switch') === L;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        document.querySelectorAll('.nav-toggle').forEach((toggle) => {
            const open = toggle.getAttribute('aria-expanded') === 'true';
            toggle.textContent = open ? pack.navClose : pack.navMenu;
            toggle.setAttribute('aria-label', pack.navMenuAria);
        });

        if (!silent) {
            global.dispatchEvent(new CustomEvent('site-lang-change', { detail: { lang: L } }));
        }
    }

    function bind() {
        const initial = getLang();
        apply(initial, { silent: true });
        document.querySelectorAll('[data-site-lang]').forEach((sel) => {
            if (sel.dataset.i18nBound) return;
            sel.dataset.i18nBound = '1';
            sel.addEventListener('change', () => {
                const next = setLang(sel.value);
                apply(next);
            });
        });
        document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
            if (btn.dataset.i18nBound) return;
            btn.dataset.i18nBound = '1';
            btn.addEventListener('click', () => {
                const next = setLang(btn.getAttribute('data-lang-switch'));
                apply(next);
            });
        });
    }

    global.RogueSiteI18n = {
        PACKS,
        getLang,
        setLang,
        t,
        apply,
        bind,
        availabilityLabel
    };
})(typeof window !== 'undefined' ? window : globalThis);
