const I18N = {
  id: {
    'prod.kicker': 'PRODUCTS · SOFTWARE ECOSYSTEM',
    'prod.title1': 'UNIFIED CONTROL PLANE',
    'prod.title2': 'VATRAOS, VATRACONTROL, VATRACLOUD & ISO RELEASES',
    'prod.sub': 'Platform perangkat lunak infrastruktur jaringan independen berbasis Linux-native networking: dari kernel data plane hingga orkestrasi fleet jarak jauh.',
    'prod.p1.desc': 'OS router Linux-native (SquashFS BIOS & UEFI) dengan A/B slot rollback, Safe Mode commit-confirm, Kernel Reconciler, dan VRF/EVPN/MPLS.',
    'prod.p1.cta': 'UNDUH ISO',
    'prod.p2.desc': 'Antarmuka desktop MDI cepat untuk konfigurasi BGP/OSPF, live Resource, ping/traceroute, Safe Mode transaction, & Vatra-CLI.',
    'prod.p2.cta': 'QUICKSTART',
    'prod.p3.desc': 'Kelola armada router di belakang NAT/CGNAT via RelayHub terenkripsi, endpoint /[CODE], & 5-role Organization RBAC.',
    'prod.p3.cta': 'BUKA VATRACLOUD',
    'prod.p4.desc': 'Firewall nftables G3–G10, API TLS :8443, VRRP + conntrackd active-standby, & Suricata IDS/IPS hooks.',
    'prod.p4.cta': 'PANDUAN OPERASI',
    'sol.kicker': 'SOLUTIONS · DEPLOYMENT USE CASES',
    'sol.title1': 'REFERENCE ARCHITECTURES',
    'sol.title2': 'DIRANCANG UNTUK ISP CORE, EDGE, OVERLAY & HA',
    'sol.sub': 'VatraOS dan VatraCloud dirancang untuk berbagai skenario jaringan produksi di atas infrastruktur x86-64 pilihan operator.',
    'sol.disclaimer': '<strong>CATATAN ARSITEKTUR:</strong> Seluruh kartu di atas merupakan <em>Reference Architecture</em> untuk penggunaan perangkat lunak VatraOS/VatraCloud, bukan produk hardware fisik bermerek Vantara yang dijual atau dikirimkan secara komersial.',
    'comp.kicker': 'INFRASTRUCTURE READINESS',
    'comp.title1': 'HARDWARE COMPATIBILITY & VALIDATION',
    'comp.title2': 'STATUS DUKUNGAN TRANSPARAN & BATASAN BUKTI',
    'comp.p1': 'VatraOS dirancang beroperasi di atas infrastruktur x86-64 menggunakan Linux networking native dan driver NIC yang didukung. Program kompatibilitas kami mengevaluasi perangkat keras, interface jaringan, resource sistem, serta perilaku operasional untuk menetapkan kelayakan deployment.',
    'comp.p2': '<strong>Compatibility is not equivalent to certification.</strong> Status dukungan hardware didasarkan pada bukti pengujian dan kualifikasi yang terdokumentasi secara transparan.',
    'comp.c1.title': 'Dukungan Driver & Kernel',
    'comp.c1.desc': 'Kompatibilitas teridentifikasi melalui kernel x86-64 Linux & driver NIC (<code>igc</code>, <code>igb</code>, <code>i40e</code>, <code>ice</code>, <code>mlx5_core</code>) yang dideteksi <code>show hardware</code>, tanpa kualifikasi fisik penuh.',
    'comp.c2.title': 'Kondisi Lab Terdokumentasi',
    'comp.c2.desc': 'Diuji dalam kondisi terdokumentasi, termasuk soak nonstop 72 jam & verifikasi Track C pada node KVM/Proxmox x86-64 (<code>virtio_net</code>) dengan FRR 10.3 BGP & OSPF.',
    'comp.c3.title': 'Kriteria Profil Terpenuhi',
    'comp.c3.desc': 'Dikhususkan bagi platform yang lulus kriteria kualifikasi profil tertentu. Benchmark NIC bare-metal fisik dijadwalkan dan belum diklaim sebagai qualified.',
    'comp.c4.title': 'Di Luar Cakupan / Batasan',
    'comp.c4.desc': 'Belum diuji atau diketahui memiliki keterbatasan (misal arsitektur non-x86-64, driver proprietary out-of-tree, atau kombinasi offload tak terverifikasi).',
    'comp.cta': 'LIHAT MATRIKS KOMPATIBILITAS',
    'qual.kicker': 'QUALIFICATION · VERIFIED EVIDENCE',
    'qual.title1': 'TESTED ON LIVE ROUTERS',
    'qual.title2': '72-HOUR SOAK, RECONCILER & CARRIER GATES',
    'qual.cta': 'BUKTI SOAK',
    'qual.q1.desc': 'Uji nonstop 2026-11-27 s/d 2026-11-30 pada node live 10.72.0.36 & 10.72.0.41: 0 MiB swap, 0 journal error, BGP & OSPF aktif penuh.',
    'qual.q2.desc': 'Kernel Reconciler memantau Netlink (750ms debounce) dengan 3-way route ownership (Vatra, External, Unknown) & memulihkan drift secara aman.',
    'qual.q3.desc': 'FRR 10.3 dengan bfdd (&lt; 1s failover), frr-rpki-rtrlib, TCP-MD5, GTSM, bogon filter, & audit anti-route-leak otomatis.',
    'qual.q4.title': 'SINTAKS, HYGIENE & PARITAS SHA-256',
    'qual.q4.desc': 'Terverifikasi melalui <code>verify-release-gate.mjs</code> (75 syntax checks, 13 LF scripts, 310 manifest files), 285/285 automated tests PASS, serta Track C persistent revocation & 7-actor RBAC matrix.',
    'qual.vapa.desc': 'VatraOS v5.1.0 Stable: 285/285 automated tests PASS (78 suite), 6 celah Network Fundamentals &amp; 28 audit mixed-config selesai diperbaiki, serta 6/6 VAPA Repeatability PASS (delay turun 92.75%–99.22%, 0 false-positive); uji bare-metal 10G–40G dijadwalkan pada tahap lab fisik.',
    'qual.q5.title': 'CAKUPAN TRANSPARAN',
    'qual.q5.desc': 'Pengujian live saat ini berjalan di VM KVM/Proxmox; validasi line-rate 10G/25G bare-metal NIC, hardware offload, dan thermal soak fisik dijadwalkan pada tahap lab fisik berikutnya.',
    'cloud.title1': 'SCALE YOUR FLEET',
    'cloud.title2': 'FREE COMMUNITY ATAU BUSINESS ORGANIZATION',
    'cloud.sub': 'Mulai gratis di VatraCloud atau gunakan paket Business Organization untuk manajemen tim NOC, RBAC, dan Cloud Router Identity tanpa IP publik.',
    'cloud.cta': 'BUKA VATRACLOUD',
    'cloud.p1.desc': 'ISO VatraOS v5.1.0 penuh, VatraControl MDI lokal, dan pendaftaran cloud gratis untuk lab & edge router pribadi.',
    'cloud.p1.cta': 'DAFTAR GRATIS',
    'cloud.p2.desc': 'Organisasi CTN-ORG, 5-role RBAC tim NOC, Cloud Router Identity /[CODE], & audit.jsonl compliance log.',
    'cloud.p2.cta': 'BUKA PORTAL',
    'hw.title2': 'COMING SOON — LINI APPLIANCE MASA DEPAN',
    'hw.sub': 'Vantara saat ini berfokus penuh pada perangkat lunak VatraOS dan VatraCloud. Lini appliance hardware berikut berstatus <strong>Coming Soon</strong> dan akan dibuka setelah kualifikasi fisik & rantai pasok selesai.',
    'hw.c1.desc': 'Konsep compact edge appliance untuk branch networking, firewall, dan infrastruktur remote cabang.',
    'hw.c2.desc': 'Konsep platform routing rackmount untuk deployment ISP, multi-uplink, dan jaringan core.',
    'hw.c3.desc': 'Konsep reference deployment untuk arsitektur router redundan dan failover terpadu.',
    'footer.tag': 'Indonesia · Perangkat Lunak Infrastruktur Jaringan Linux Independen',
    searchPlaceholder: 'Cari VatraOS, Solutions, BGP, RPKI, VatraCloud...',
    searchEmpty: 'Tidak ada hasil.',
    refBadge: 'REFERENCE ARCHITECTURE'
  },
  en: {
    'prod.kicker': 'PRODUCTS · SOFTWARE ECOSYSTEM',
    'prod.title1': 'UNIFIED CONTROL PLANE',
    'prod.title2': 'VATRAOS, VATRACONTROL, VATRACLOUD & ISO RELEASES',
    'prod.sub': 'Independent Linux-native network infrastructure software platform: from the kernel data plane to remote fleet orchestration.',
    'prod.p1.desc': 'Linux-native router OS (SquashFS BIOS & UEFI) with A/B slot rollback, Safe Mode commit-confirm, Kernel Reconciler, and VRF/EVPN/MPLS.',
    'prod.p1.cta': 'ISO DOWNLOADS',
    'prod.p2.desc': 'Fast multi-window MDI desktop client for BGP/OSPF configuration, live Resource telemetry, ping/traceroute, Safe Mode, & Vatra-CLI.',
    'prod.p2.cta': 'QUICKSTART',
    'prod.p3.desc': 'Manage router fleets behind NAT/CGNAT via encrypted RelayHub, /[CODE] endpoints, & 5-role Organization RBAC.',
    'prod.p3.cta': 'OPEN VATRACLOUD',
    'prod.p4.desc': 'Default-deny nftables G3–G10 firewall, TLS :8443 API, VRRP + conntrackd active-standby HA, & Suricata IDS/IPS hooks.',
    'prod.p4.cta': 'OPERATIONS GUIDE',
    'sol.kicker': 'SOLUTIONS · DEPLOYMENT USE CASES',
    'sol.title1': 'REFERENCE ARCHITECTURES',
    'sol.title2': 'DESIGNED FOR ISP CORE, EDGE, OVERLAY & HA',
    'sol.sub': 'VatraOS and VatraCloud are engineered for production network architectures running on operator-selected x86-64 infrastructure.',
    'sol.disclaimer': '<strong>ARCHITECTURE NOTICE:</strong> All cards above represent <em>Reference Architectures</em> for VatraOS/VatraCloud software deployments, not Vantara-branded physical hardware products available for commercial sale.',
    'comp.kicker': 'INFRASTRUCTURE READINESS',
    'comp.title1': 'HARDWARE COMPATIBILITY & VALIDATION',
    'comp.title2': 'TRANSPARENT SUPPORT STATUS & EVIDENCE BOUNDARIES',
    'comp.p1': 'VatraOS is designed to operate on x86-64 infrastructure using native Linux networking and supported NIC drivers. Our compatibility program evaluates hardware, network interfaces, system resources, and operational behavior to establish deployment suitability.',
    'comp.p2': '<strong>Compatibility is not equivalent to certification.</strong> Hardware support status is based on documented testing and qualification evidence.',
    'comp.c1.title': 'Driver & Kernel Support',
    'comp.c1.desc': 'Identified compatibility via upstream Linux x86-64 kernel & NIC drivers (<code>igc</code>, <code>igb</code>, <code>i40e</code>, <code>ice</code>, <code>mlx5_core</code>) detected by <code>show hardware</code>, without full physical qualification.',
    'comp.c2.title': 'Documented Lab Conditions',
    'comp.c2.desc': 'Tested under documented conditions, including 72h continuous soak & Track C verification on x86-64 KVM/Proxmox nodes (<code>virtio_net</code>) running FRR 10.3 BGP & OSPF.',
    'comp.c3.title': 'Profile Criteria Met',
    'comp.c3.desc': 'Reserved strictly for platforms that pass defined qualification criteria for a specific deployment profile. Physical bare-metal NIC benchmarks are scheduled and not yet claimed as qualified.',
    'comp.c4.title': 'Outside Scope / Known Limits',
    'comp.c4.desc': 'Not tested or known to have limitations (e.g., non-x86-64 architectures, proprietary out-of-tree NIC drivers, or unverified hardware offload combinations).',
    'comp.cta': 'VIEW HARDWARE COMPATIBILITY MATRIX',
    'qual.kicker': 'QUALIFICATION · VERIFIED EVIDENCE',
    'qual.title1': 'TESTED ON LIVE ROUTERS',
    'qual.title2': '72-HOUR SOAK, RECONCILER & CARRIER GATES',
    'qual.cta': 'SOAK EVIDENCE',
    'qual.q1.desc': 'Continuous test from 2026-11-27 to 2026-11-30 on live nodes 10.72.0.36 & 10.72.0.41: 0 MiB swap, 0 journal errors, full BGP & OSPF active.',
    'qual.q2.desc': 'Kernel Reconciler monitors Netlink (750ms debounce) with 3-way route ownership (Vatra, External, Unknown) & safely restores managed drift.',
    'qual.q3.desc': 'FRR 10.3 with bfdd (&lt; 1s failover), frr-rpki-rtrlib, TCP-MD5, GTSM, bogon filtering, & automated anti-route-leak auditing.',
    'qual.q4.title': 'SYNTAX, HYGIENE & SHA-256 PARITY',
    'qual.q4.desc': 'Verified via <code>verify-release-gate.mjs</code> (75 syntax checks, 13 LF scripts, 310 manifest files), 285/285 automated tests PASS, plus Track C persistent revocation & 7-actor RBAC matrix.',
    'qual.vapa.desc': 'VatraOS v5.1.0 Stable: 285/285 automated tests PASS (78 suites), 6 Network Fundamentals &amp; 28 mixed-config audit items resolved, and 6/6 VAPA Repeatability PASS (92.75%–99.22% delay drop, 0 false positives); physical bare-metal 10G–40G tests are scheduled next.',
    'qual.q5.title': 'TRANSPARENT SCOPE',
    'qual.q5.desc': 'Live testing currently runs on KVM/Proxmox VMs; bare-metal 10G/25G NIC line-rate validation, hardware offload, and physical thermal soak are scheduled for the next physical lab phase.',
    'cloud.title1': 'SCALE YOUR FLEET',
    'cloud.title2': 'FREE COMMUNITY OR BUSINESS ORGANIZATION',
    'cloud.sub': 'Start free on VatraCloud or adopt Business Organization for NOC team RBAC and zero-public-IP Cloud Router Identity.',
    'cloud.cta': 'LAUNCH VATRACLOUD',
    'cloud.p1.desc': 'Full VatraOS v5.1.0 ISO, local VatraControl MDI, and free cloud registration for labs & personal edge routers.',
    'cloud.p1.cta': 'REGISTER FREE',
    'cloud.p2.desc': 'CTN-ORG organizations, 5-role NOC RBAC, Cloud Router Identity /[CODE], & append-only audit.jsonl compliance logs.',
    'cloud.p2.cta': 'OPEN PORTAL',
    'hw.title2': 'COMING SOON — FUTURE APPLIANCE LINEUP',
    'hw.sub': 'Vantara is currently focused on VatraOS and VatraCloud software. The following appliance lineup is marked <strong>Coming Soon</strong> and will open after physical qualification and supply chain readiness.',
    'hw.c1.desc': 'Compact edge appliance concept for branch networking, firewalling, and remote site infrastructure.',
    'hw.c2.desc': 'Rackmount routing platform concept for ISP edge, multi-uplink, and core network deployments.',
    'hw.c3.desc': 'Reference deployment concept for redundant router architectures and active-standby failover.',
    'footer.tag': 'Indonesia · Independent Linux Network Infrastructure Software',
    searchPlaceholder: 'Search VatraOS, Solutions, BGP, RPKI, VatraCloud...',
    searchEmpty: 'No matching results.',
    refBadge: 'REFERENCE ARCHITECTURE'
  }
};

const HERO_SLIDES = [
  {
    tab: { id: 'Vantara Platform', en: 'Vantara Platform' },
    title: { id: 'Infrastructure, engineered for control.', en: 'Infrastructure, engineered for control.' },
    summary: {
      id: 'Perangkat lunak infrastruktur jaringan independen untuk routing, manajemen fleet, dan kontrol operasional — dibangun di atas Linux-native networking, FRRouting 10.3, dan RelayHub tanpa IP publik.',
      en: 'Independent network infrastructure software for routing, fleet management, and operational control — built on Linux-native networking, FRRouting 10.3, and zero-public-IP RelayHub.'
    },
    specs: {
      id: ['Linux-Native VatraOS v5.1.0 (Stable)', 'FRR 10.3 BGP · RPKI · BFD', 'VatraControl MDI Client', 'VatraCloud Fleet /[CODE]', 'Ownership-Aware Reconciler', '285/285 Tests & 72h Soak Verified'],
      en: ['Linux-Native VatraOS v5.1.0 (Stable)', 'FRR 10.3 BGP · RPKI · BFD', 'VatraControl MDI Client', 'VatraCloud Fleet /[CODE]', 'Ownership-Aware Reconciler', '285/285 Tests & 72h Soak Verified']
    },
    ctaPrimary: { label: { id: 'JELAJAHI VATRAOS', en: 'EXPLORE VATRAOS' }, href: '#products' },
    ctaSecondary: { label: { id: 'VATRACLOUD', en: 'VATRACLOUD' }, href: '#vatracloud' },
    img: './assets/hero-platform.jpg?v=3.3.3',
    alt: 'Vantara Unified Infrastructure Control Plane'
  },
  {
    tab: { id: 'ISP & Core Routing', en: 'ISP & Core Routing' },
    title: { id: 'Arsitektur ISP & Core Routing', en: 'ISP & Core Routing Architecture' },
    summary: {
      id: 'Arsitektur referensi multi-upstream dan peering berbasis VatraOS v5.1.0, FRRouting 10.3, validasi RPKI ROA, anti-route-leak RFC 8212, dan BFD sub-detik di atas server x86-64.',
      en: 'Reference architecture for multi-upstream and peering built on VatraOS v5.1.0, FRRouting 10.3, RPKI ROA validation, RFC 8212 anti-route-leak, and sub-second BFD on x86-64 servers.'
    },
    specs: {
      id: ['Reference Architecture (10G/25G)', 'FRR 10.3 BGP + OSPF + LDP', 'RFC 8212 + RPKI + TCP-MD5', 'BFD < 1s Link Failover', 'nftables Default-Deny G10', 'VatraCloud Ready /[CODE]'],
      en: ['Reference Architecture (10G/25G)', 'FRR 10.3 BGP + OSPF + LDP', 'RFC 8212 + RPKI + TCP-MD5', 'BFD < 1s Link Failover', 'nftables Default-Deny G10', 'VatraCloud Ready /[CODE]']
    },
    ctaPrimary: { label: { id: 'LIHAT SOLUTIONS', en: 'VIEW SOLUTIONS' }, href: '#solutions' },
    ctaSecondary: { label: { id: 'KOMPATIBILITAS', en: 'COMPATIBILITY' }, href: '#compatibility' },
    img: './assets/hero-isp-core.jpg?v=3.3.3',
    alt: 'ISP & Core Routing Reference Architecture'
  },
  {
    tab: { id: 'VatraOS v5.1.0 (Stable)', en: 'VatraOS v5.1.0 (Stable)' },
    title: { id: 'VatraOS v5.1.0 (Stable) ISO', en: 'VatraOS v5.1.0 (Stable) ISO' },
    summary: {
      id: 'OS Router Linux independen berbasis Debian + FRR 10.3 + Kernel Reconciler (< 4s auto-heal) + VAPA adaptive queueing + Network Fundamentals lengkap (Bridge/LACP, MSS Clamp, DHCP/PPPoE Client, IPv6 RA, Chrony NTP), ukuran 322.40 MiB dengan dual-slot A/B rollback untuk x86-64.',
      en: 'Independent Linux router OS based on Debian + FRR 10.3 + Kernel Reconciler (< 4s auto-heal) + VAPA adaptive queueing + hardened Network Fundamentals (Bridge/LACP, MSS Clamp, DHCP/PPPoE Client, IPv6 RA, Chrony NTP), 322.40 MiB with dual-slot A/B rollback for x86-64.'
    },
    specs: {
      id: ['322.40 MiB Hybrid BIOS/UEFI', 'VAPA: -92.8% to -99.2% Delay', '285/285 Automated Tests PASS', 'Bridge/LACP + DHCP/PPPoE Client', 'Ed25519 Signed OTA + A/B', 'Release Gate 75/75 PASS'],
      en: ['322.40 MiB Hybrid BIOS/UEFI', 'VAPA: -92.8% to -99.2% Delay', '285/285 Automated Tests PASS', 'Bridge/LACP + DHCP/PPPoE Client', 'Ed25519 Signed OTA + A/B', 'Release Gate 75/75 PASS']
    },
    ctaPrimary: { label: { id: 'VERIFIKASI', en: 'VERIFICATION' }, href: '#qualification' },
    ctaSecondary: { label: { id: 'RILIS GITHUB', en: 'GITHUB RELEASE' }, href: 'https://github.com/rozzulabil-dev/Vatra-OS/releases/tag/v5.1.0', external: true },
    img: './assets/hero-iso.jpg?v=3.3.3',
    alt: 'VatraOS v5.1.0 Dual-Slot A/B Image'
  },
  {
    tab: { id: 'VatraCloud Fleet', en: 'VatraCloud Fleet' },
    title: { id: 'VatraCloud Fleet', en: 'VatraCloud Fleet' },
    summary: {
      id: 'Kontroler fleet cloud multi-tenant tanpa IP publik. Hubungkan router cabang lewat RelayHub, kelola tim NOC dengan 5-role RBAC & audit log.',
      en: 'Multi-tenant cloud fleet controller without public IPs. Connect branch routers over RelayHub and manage NOC teams with 5-role RBAC & audit logs.'
    },
    specs: {
      id: ['Zero-Public-IP RelayHub', 'Cloud Identity /[CODE]', '5-Role Organization RBAC', 'Append-Only audit.jsonl', 'Paket Free & Business', 'cloud.techsolutionnusantara.my.id'],
      en: ['Zero-Public-IP RelayHub', 'Cloud Identity /[CODE]', '5-Role Organization RBAC', 'Append-Only audit.jsonl', 'Free & Business Plans', 'cloud.techsolutionnusantara.my.id']
    },
    ctaPrimary: { label: { id: 'PAKET LAYANAN', en: 'PLANS' }, href: '#vatracloud' },
    ctaSecondary: { label: { id: 'BUKA PORTAL', en: 'OPEN PORTAL' }, href: 'https://cloud.techsolutionnusantara.my.id', external: true },
    img: './assets/hero-cloud-fleet.jpg?v=3.3.3',
    alt: 'VatraCloud Zero-Public-IP Fleet Relay'
  }
];

const SOLUTIONS_ITEMS = [
  {
    title: 'ISP & Core Routing',
    tags: ['BGP', 'RPKI', 'BFD', 'Multi-upstream', 'Core routing'],
    desc: {
      id: 'Routing infrastructure untuk multi-upstream, peering, dan network core berbasis FRRouting 10.3 & kebijakan anti-route-leak.',
      en: 'Routing infrastructure for multi-upstream, peering, and network core powered by FRRouting 10.3 & anti-route-leak policies.'
    },
    href: '#qualification',
    img: './assets/sol-isp-core.jpg?v=3.3.3'
  },
  {
    title: 'Edge & Branch Networking',
    tags: ['Firewall', 'VPN', 'Routing', 'Remote infrastructure'],
    desc: {
      id: 'Network control untuk cabang, edge, remote office, dan distributed infrastructure dengan Multi-WAN & WireGuard mesh.',
      en: 'Network control for branches, edge sites, remote offices, and distributed infrastructure with Multi-WAN & WireGuard mesh.'
    },
    href: '#vatracloud',
    img: './assets/sol-edge-branch.jpg?v=3.3.3'
  },
  {
    title: 'Carrier Overlay Networking',
    tags: ['EVPN', 'VXLAN', 'MPLS', 'VRF'],
    desc: {
      id: 'Overlay dan virtual network untuk segmented infrastructure dan multi-site connectivity berbasis Linux VRF & L2/L3 fabric.',
      en: 'Overlay and virtual networking for segmented infrastructure and multi-site connectivity on Linux VRF & L2/L3 fabrics.'
    },
    href: '#products',
    img: './assets/sol-carrier-overlay.jpg?v=3.3.3'
  },
  {
    title: 'High Availability Infrastructure',
    tags: ['VRRP', 'Conntrack synchronization', 'Failover architecture', 'Redundancy'],
    desc: {
      id: 'Reference design untuk redundancy, state synchronization, recovery otomatis, dan availability engineering.',
      en: 'Reference design for redundancy, stateful synchronization, automated recovery, and availability engineering.'
    },
    href: '#qualification',
    img: './assets/sol-ha-cluster.jpg?v=3.3.3'
  }
];

let currentLang = (() => {
  try {
    const saved = localStorage.getItem('vantara_lang');
    return saved === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
})();

let activeSlide = 0;
let slideTimer = null;

function renderHero(idx) {
  activeSlide = idx;
  const s = HERO_SLIDES[idx];
  const l = currentLang;
  document.getElementById('hero-stage').innerHTML = `
    <div class="hero-visual">
      <img src="${s.img}" alt="${s.alt}" class="hero-img" loading="eager" />
    </div>
    <div class="hero-copy">
      <h1>${s.title[l]}</h1>
      <p class="hero-summary">${s.summary[l]}</p>
      <ul class="hero-specs">${s.specs[l].map((x) => `<li>${x}</li>`).join('')}</ul>
      <div class="hero-ctas">
        <a class="mtk-btn mtk-btn-light" href="${s.ctaPrimary.href}"><span>${s.ctaPrimary.label[l]}</span></a>
        <a class="mtk-btn mtk-btn-light" href="${s.ctaSecondary.href}" ${s.ctaSecondary.external ? 'target="_blank" rel="noopener"' : ''}><span>${s.ctaSecondary.label[l]}</span></a>
      </div>
    </div>
  `;

  document.getElementById('hero-tabs').innerHTML = HERO_SLIDES.map((item, i) => `
    <button class="hero-tab ${i === idx ? 'active' : ''}" onclick="selectSlide(${i})">${item.tab[l]}</button>
  `).join('');
}

window.selectSlide = function selectSlide(idx) {
  renderHero(idx);
  clearInterval(slideTimer);
  slideTimer = setInterval(() => renderHero((activeSlide + 1) % HERO_SLIDES.length), 6500);
};

function renderSolutionsGrid() {
  const l = currentLang;
  const badge = I18N[l].refBadge;
  document.getElementById('solutions-grid').innerHTML = SOLUTIONS_ITEMS.map((item) => `
    <a class="solution-card" href="${item.href}">
      <div class="solution-top">
        <span class="ref-badge">${badge}</span>
      </div>
      <img src="${item.img}" alt="${item.title}" class="solution-img" loading="lazy" />
      <h3>${item.title}</h3>
      <div class="tag-row">${item.tags.map((t) => `<span class="arch-tag">${t}</span>`).join('')}</div>
      <p>${item.desc[l]}</p>
    </a>
  `).join('');
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  document.documentElement.lang = currentLang;
  try {
    localStorage.setItem('vantara_lang', currentLang);
  } catch { /* ignore */ }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  const searchInp = document.getElementById('search-input');
  if (searchInp) searchInp.placeholder = dict.searchPlaceholder;

  renderHero(activeSlide);
  renderSolutionsGrid();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

window.copySha = function copySha() {
  const sha = '1cdf4a0ddd38c75e35beb3ea9c08037810cf6a15eb2a5e5296b546cffd756707';
  navigator.clipboard?.writeText(sha).catch(() => {});
  const el = document.getElementById('iso-sha');
  el.textContent = `COPIED: ${sha}`;
  setTimeout(() => { el.textContent = `SHA-256 (v5.1.0): ${sha}`; }, 2200);
};

window.closeSearch = function closeSearch() {
  document.getElementById('search-modal').classList.add('hidden');
};

document.getElementById('btn-search').onclick = () => {
  document.getElementById('search-modal').classList.remove('hidden');
  document.getElementById('search-input').focus();
  renderSearch('');
};

function renderSearch(q) {
  const term = q.trim().toLowerCase();
  const l = currentLang;
  const pool = [
    ...SOLUTIONS_ITEMS.map((s) => ({ title: `${s.title} (Reference Architecture)`, sub: `${s.tags.join(' · ')} — ${s.desc[l]}`, action: () => { closeSearch(); location.hash = '#solutions'; } })),
    { title: 'VatraOS v5.1.0 (Stable) ISO', sub: '322.40 MiB SquashFS · VAPA + Hardened Network Fundamentals', action: () => window.open('https://github.com/rozzulabil-dev/Vatra-OS/releases/tag/v5.1.0', '_blank') },
    { title: 'VatraOS v5.1.0 Release Notes (Problem & Fix Audit)', sub: '6 Network Fundamentals + 28 Mixed-Config Fixes · 285/285 Tests PASS', action: () => window.open('https://github.com/rozzulabil-dev/Vatra-OS/releases/tag/v5.1.0', '_blank') },
    { title: 'VatraControl MDI', sub: 'Desktop multi-window NOC client', action: () => { closeSearch(); location.hash = '#products'; } },
    { title: 'Vantara Hardware (Coming Soon)', sub: 'Vatra Edge, Vatra Core, Vatra HA — Coming Soon', action: () => { closeSearch(); location.hash = '#hardware'; } },
    { title: 'Hardware Compatibility & Validation', sub: 'Compatible, Tested, Qualified & Unsupported definitions', action: () => { closeSearch(); location.hash = '#compatibility'; } },
    { title: 'Qualification Evidence & 72h Soak', sub: '72h09m52s soak, Netlink self-heal, RFC 8212 + RPKI + BFD', action: () => { closeSearch(); location.hash = '#qualification'; } },
    { title: 'VatraCloud Fleet Controller', sub: 'cloud.techsolutionnusantara.my.id', action: () => window.open('https://cloud.techsolutionnusantara.my.id', '_blank') }
  ];
  const matches = pool.filter((x) => !term || x.title.toLowerCase().includes(term) || x.sub.toLowerCase().includes(term));
  const box = document.getElementById('search-results');
  box.innerHTML = matches.map((m, i) => `<div class="search-item" data-idx="${i}"><strong>${m.title}</strong><div>${m.sub}</div></div>`).join('') || `<div class="search-item">${I18N[l].searchEmpty}</div>`;
  box.querySelectorAll('.search-item[data-idx]').forEach((el) => {
    el.onclick = () => matches[Number(el.dataset.idx)].action();
  });
}

document.getElementById('search-input').oninput = (e) => renderSearch(e.target.value);

const tsnNav = document.getElementById('tsn-nav');
document.getElementById('btn-menu').onclick = () => {
  tsnNav.classList.toggle('open');
};
tsnNav.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => tsnNav.classList.remove('open'));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    tsnNav.classList.remove('open');
    closeSearch();
  }
});

document.getElementById('scroll-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

applyLanguage(currentLang);
slideTimer = setInterval(() => renderHero((activeSlide + 1) % HERO_SLIDES.length), 6500);
