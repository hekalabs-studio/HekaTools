/**
 * HekaTools Web - Client-side Application Logic
 * Menangani interaksi UI, pencarian, filter kategori, dark mode, dan API calls untuk semua 13 studio.
 */

// Global Icon SVG untuk Tombol dan Aksi UI
const BTN_SVGS = {
  bolt: `<svg class="btn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  download: `<svg class="btn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
  scissors: `<svg class="btn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>`,
  search: `<svg class="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
  clipboard: `<svg class="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>`,
  sparkle: `<svg class="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>`,
  send: `<svg class="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`,
  refresh: `<svg class="btn-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`
};

// Data Katalog Alat Serbaguna - Setiap alat memiliki Studio Modal tersendiri
const TOOLS_CATALOG = [
  // Media Suite (5 Alat)
  {
    id: "youtube-clipper",
    name: "YouTube Clipper",
    desc: "Potong menit tertentu dari video YouTube panjang tanpa unduh berkas penuh.",
    category: "downloader",
    icon: "",
    iconClass: "icon-rose",
    badge: "CLIPPER",
    badgeClass: "badge-mint",
    subtag: "MP4 • MP3",
    action: "openClipperModal",
  },
  {
    id: "media-downloader",
    name: "Video Downloader",
    desc: "Unduh video TikTok, IG, dan YouTube tanpa watermark.",
    category: "downloader",
    icon: "",
    iconClass: "icon-rose",
    badge: "MEDSOS",
    badgeClass: "badge-blue",
    subtag: "MP4 • MP3",
    action: "openDownloaderModal",
  },
  {
    id: "sticker-maker",
    name: "Stiker WhatsApp",
    desc: "Ubah foto jadi stiker WebP transparan instan.",
    category: "sticker",
    icon: "",
    iconClass: "icon-mint",
    badge: "WEBP",
    badgeClass: "badge-mint",
    subtag: "Bot Ready",
    action: "openStickerMakerModal",
  },
  {
    id: "converter-file",
    name: "Konverter Dokumen",
    desc: "Konversi berkas PDF, Word, Excel, dan gambar.",
    category: "converter",
    icon: "",
    iconClass: "icon-violet",
    badge: "DOKUMEN",
    badgeClass: "badge-violet",
    subtag: "Multi-Format",
    action: "openConverterFileModal",
  },
  {
    id: "video-audio-converter",
    name: "Voice Note (VN)",
    desc: "Ubah audio dan video jadi voice note resmi WhatsApp.",
    category: "converter",
    icon: "",
    iconClass: "icon-blue",
    badge: "AUDIO",
    badgeClass: "badge-blue",
    subtag: "Opus 64k",
    action: "openConverterModal",
  },

  // AI & Creative Studio (8 Alat)
  {
    id: "brat-maker",
    name: "Brat Sticker Studio",
    desc: "Bikin stiker teks gaya album Brat estetik.",
    category: "sticker",
    icon: "",
    iconClass: "icon-mint",
    badge: "VIRAL",
    badgeClass: "badge-mint",
    subtag: "Custom Text",
    action: "openBratModal",
  },
  {
    id: "remove-bg",
    name: "Hapus Background",
    desc: "Hapus latar belakang foto otomatis dengan AI.",
    category: "sticker",
    icon: "",
    iconClass: "icon-rose",
    badge: "AI MODEL",
    badgeClass: "badge-violet",
    subtag: "Auto-Cut",
    action: "openRemoveBgModal",
  },
  {
    id: "brat-video",
    name: "Brat Video MP4",
    desc: "Video animasi teks bertahap gaya Brat MP4.",
    category: "sticker",
    icon: "",
    iconClass: "icon-blue",
    badge: "ANIMASI",
    badgeClass: "badge-blue",
    subtag: "Looping MP4",
    action: "openBratVideoModal",
  },
  {
    id: "quote-chat",
    name: "Quote Chat Maker",
    desc: "Bikin gambar kutipan chat WhatsApp estetik.",
    category: "sticker",
    icon: "",
    iconClass: "icon-blue",
    badge: "KUTIPAN",
    badgeClass: "badge-blue",
    subtag: "PNG HD",
    action: "openQuoteChatModal",
  },
  {
    id: "hdr-upscale",
    name: "Penjernih Foto HDR",
    desc: "Perjelas dan tingkatkan resolusi foto buram.",
    category: "sticker",
    icon: "",
    iconClass: "icon-amber",
    badge: "HDR AI",
    badgeClass: "badge-blue",
    subtag: "2x • 4x Upscale",
    action: "openHdrModal",
  },
  {
    id: "recolor-photo",
    name: "Pewarna Foto Lawas",
    desc: "Beri warna foto hitam putih secara otomatis.",
    category: "sticker",
    icon: "",
    iconClass: "icon-amber",
    badge: "RECOLOR",
    badgeClass: "badge-amber",
    subtag: "Vintage Restore",
    action: "openRecolorModal",
  },
  {
    id: "ai-chat",
    name: "Google AI Smart Chat",
    desc: "Tanya jawab cerdas sains, coding, dan tugas kuliah.",
    category: "ai",
    icon: "",
    iconClass: "icon-blue",
    badge: "CERDAS",
    badgeClass: "badge-blue",
    subtag: "Groq • Gemini",
    action: "openAiModal",
  },
  {
    id: "ai-image-gen",
    name: "AI Image Generator",
    desc: "Buat gambar AI fotorealistis dan 3D dari teks.",
    category: "ai",
    icon: "",
    iconClass: "icon-blue",
    badge: "FLUX AI",
    badgeClass: "badge-violet",
    subtag: "Text-to-Image",
    action: "openImageGenModal",
  },

  // Utilitas & Harian (9 Alat)
  {
    id: "ocr-scanner",
    name: "Scan Teks (OCR)",
    desc: "Salin teks langsung dari foto atau tangkapan layar.",
    category: "utilities",
    icon: "",
    iconClass: "icon-blue",
    badge: "OCR",
    badgeClass: "badge-blue",
    subtag: "Tesseract Engine",
    action: "openOcrModal",
  },
  {
    id: "cek-pln",
    name: "Tagihan Listrik PLN",
    desc: "Cek rincian dan total tagihan listrik pascabayar.",
    category: "utilities",
    icon: "",
    iconClass: "icon-amber",
    badge: "PLN",
    badgeClass: "badge-blue",
    subtag: "Resmi Online",
    action: "openPlnModal",
  },
  {
    id: "qr-studio",
    name: "QR Code Studio",
    desc: "Bikin dan scan kode QR link, teks, atau WiFi.",
    category: "utilities",
    icon: "",
    iconClass: "icon-mint",
    badge: "QR CODE",
    badgeClass: "badge-mint",
    subtag: "Gen & Scan",
    action: "openQrStudioModal",
  },
  {
    id: "tts-studio",
    name: "Teks ke Suara (TTS)",
    desc: "Ubah teks tulisan jadi suara ucapan MP3 alami.",
    category: "utilities",
    icon: "",
    iconClass: "icon-violet",
    badge: "VOICE MP3",
    badgeClass: "badge-violet",
    subtag: "6 Bahasa",
    action: "openTtsModal",
  },
  {
    id: "shortlink-studio",
    name: "Pemendek Link",
    desc: "Perpendek URL panjang jadi ringkas dan aman.",
    category: "utilities",
    icon: "",
    iconClass: "icon-blue",
    badge: "SHORTLINK",
    badgeClass: "badge-blue",
    subtag: "Instant Copy",
    action: "openShortlinkModal",
  },
  {
    id: "religi-hub",
    name: "Portal Religi & Ibadah",
    desc: "Al-Qur'an digital, jadwal sholat, dan Alkitab.",
    category: "religi",
    icon: "",
    iconClass: "icon-mint",
    badge: "IBADAH",
    badgeClass: "badge-mint",
    subtag: "114 Surat • Jadwal",
    action: "openReligiModal",
  },
  {
    id: "encyclopedia-hub",
    name: "KBBI & Ensiklopedia",
    desc: "Kamus resmi KBBI dan ensiklopedia Wikipedia.",
    category: "informasi",
    icon: "",
    iconClass: "icon-blue",
    badge: "EDUKASI",
    badgeClass: "badge-blue",
    subtag: "Kamus Resmi",
    action: "openEncyclopediaModal",
  },
  {
    id: "geo-info",
    name: "Cuaca & Kode Pos",
    desc: "Prakiraan cuaca BMKG dan pencarian kode pos.",
    category: "informasi",
    icon: "",
    iconClass: "icon-amber",
    badge: "INFO KOTA",
    badgeClass: "badge-blue",
    subtag: "BMKG • Pos ID",
    action: "openGeoInfoModal",
  },
  {
    id: "lyrics-finder",
    name: "Pencari Lirik Lagu",
    desc: "Cari lirik lagu Indonesia dan mancanegara.",
    category: "utilities",
    icon: "",
    iconClass: "icon-rose",
    badge: "LIRIK",
    badgeClass: "badge-rose",
    subtag: "Artis • Judul",
    action: "openLyricsModal",
  },
];

// Helper global: Escape HTML aman untuk atribut & konten DOM
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 3 Seksi Besar Bertingkat (Suites Architecture)
const SUITES = [
  {
    id: "media-suite",
    title: "Media & Downloader",
    tag: "MEDIA • 5 ALAT",
    tagClass: "suite-tag-rose",
    desc: "Unduh video sosmed, potong klip YouTube, konversi dokumen, dan olah audio WhatsApp.",
    meta: "Engine v2.4 • <span class=\"meta-dot green\">●</span> Multi-Stream Ready",
    toolIds: ["youtube-clipper", "media-downloader", "sticker-maker", "converter-file", "video-audio-converter"]
  },
  {
    id: "ai-suite",
    title: "AI & Creative Studio",
    tag: "AI KREATIF • 8 ALAT",
    tagClass: "suite-tag-violet",
    desc: "Asisten cerdas Gemini, generator lukisan, dan olah visual foto AI.",
    meta: "Gemini 2.5 • Groq Llama 3.3",
    toolIds: ["brat-maker", "remove-bg", "brat-video", "quote-chat", "hdr-upscale", "recolor-photo", "ai-chat", "ai-image-gen"]
  },
  {
    id: "utilities-suite",
    title: "Utilitas & Harian",
    tag: "UTILITAS • 9 ALAT",
    tagClass: "suite-tag-mint",
    desc: "Alat praktis harian, informasi kota, ensiklopedia, dan ibadah digital.",
    meta: "Koneksi Aman • <span class=\"meta-dot green\">●</span> Tersinkronisasi",
    toolIds: ["ocr-scanner", "cek-pln", "qr-studio", "tts-studio", "shortlink-studio", "religi-hub", "encyclopedia-hub", "geo-info", "lyrics-finder"]
  }
];

// Warna Brat resmi
const BRAT_COLORS = {
  putih: "#FFFFFF",
  hijau: "#8ace00",
  merah: "#ff5c5c",
  biru: "#5cb3ff",
  kuning: "#fff45c",
  pink: "#ff8dc7",
  ungu: "#c9a0ff",
  oranye: "#ffa54d",
  tosca: "#5cf0e0",
  abuabu: "#d3d3d3",
  coklat: "#d2a679",
};

let currentBratColor = "#FFFFFF";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderSuitesView();
  initCategoryPills();
  initNavPills();
  initSearch();
  initQuickBar();
  initModalCloseEvents();

  // Mode Switcher & Google AI Mode (Serba Tahu)
  initModeSwitcher();
  initGoogleAiMode();

  // Inisialisasi setiap studio workspace dengan proteksi isolasi (Error Boundary)
  const studios = [
    { name: "Brat", fn: initBratStudio },
    { name: "Downloader", fn: initDownloaderStudio },
    { name: "Clipper", fn: initClipperStudio },
    { name: "RemoveBg", fn: initRemoveBgStudio },
    { name: "AI", fn: initAiStudio },
    { name: "Converter", fn: initConverterStudio },
    { name: "OCR", fn: initOcrStudio },
    { name: "PLN", fn: initPlnStudio },
    { name: "PDF", fn: initPdfStudio },
    { name: "BratVideo", fn: initBratVideoStudio },
    { name: "QuoteChat", fn: initQuoteChatStudio },
    { name: "HDR", fn: initHdrStudio },
    { name: "Recolor", fn: initRecolorStudio },
    { name: "StickerMaker", fn: initStickerMakerStudio },
    { name: "ImageGen", fn: initImageGenStudio },
    { name: "QR", fn: initQrStudio },
    { name: "TTS", fn: initTtsStudio },
    { name: "Shortlink", fn: initShortlinkStudio },
    { name: "Religi", fn: initReligiStudio },
    { name: "Encyclopedia", fn: initEncyclopediaStudio },
    { name: "GeoInfo", fn: initGeoInfoStudio },
    { name: "Lyrics", fn: initLyricsStudio }
  ];

  studios.forEach(({ name, fn }) => {
    try {
      if (typeof fn === "function") fn();
    } catch (err) {
      console.error(`[Studio Init] Kendala saat menginisialisasi studio ${name}:`, err);
    }
  });
});

// ==========================================================================
// 1. Dark / Light Mode (Flat Solid)
// ==========================================================================
function initTheme() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const toggleBtnAi = document.getElementById("themeToggleBtnAi");
  const themeIcon = document.getElementById("themeIcon");
  const themeIconAi = document.getElementById("themeIconAi");
  const savedTheme = localStorage.getItem("hekatools-theme") || "light";

  const updateIcons = (isDark) => {
    const moonSvg = `<svg class="theme-svg theme-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    const sunSvg = `<svg class="theme-svg theme-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    const iconHtml = isDark ? sunSvg : moonSvg;
    if (themeIcon) themeIcon.innerHTML = iconHtml;
    if (themeIconAi) themeIconAi.innerHTML = iconHtml;
  };

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    updateIcons(true);
  } else {
    document.body.classList.remove("dark-mode");
    updateIcons(false);
  }

  const toggleTheme = () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("hekatools-theme", isDark ? "dark" : "light");
    updateIcons(isDark);
  };

  if (toggleBtn) toggleBtn.addEventListener("click", toggleTheme);
  if (toggleBtnAi) toggleBtnAi.addEventListener("click", toggleTheme);
}

// ==========================================================================
// Mode Switcher (Tools View vs Mode AI Google Serba Tahu)
// ==========================================================================
function switchMode(mode) {
  const toolsView = document.getElementById("toolsViewContainer");
  const aiView = document.getElementById("googleAiViewContainer");
  const toolsHeader = document.getElementById("toolsHeaderInner");
  const aiHeader = document.getElementById("aiHeaderInner");
  const tabTools = document.getElementById("tabBtnTools");
  const tabAi = document.getElementById("tabBtnAi");
  const searchBox = document.querySelector(".search-box");
  const siteFooter = document.getElementById("siteFooter");

  if (mode === "ai") {
    document.body.classList.add("mode-ai");
    if (toolsView) toolsView.style.display = "none";
    if (aiView) aiView.style.display = "flex";
    if (toolsHeader) toolsHeader.style.display = "none";
    if (aiHeader) aiHeader.style.display = "flex";
    if (siteFooter) siteFooter.style.display = "none";
    if (tabTools) {
      tabTools.classList.remove("active");
      tabTools.setAttribute("aria-selected", "false");
    }
    if (tabAi) {
      tabAi.classList.add("active");
      tabAi.setAttribute("aria-selected", "true");
    }
    if (searchBox) searchBox.style.opacity = "0.35";
    localStorage.setItem("hekatools-active-mode", "ai");
    window.scrollTo(0, 0);
    setTimeout(() => {
      const input = document.getElementById("googleAiInput");
      if (input) input.focus();
    }, 80);
  } else {
    document.body.classList.remove("mode-ai");
    if (toolsView) toolsView.style.display = "block";
    if (aiView) aiView.style.display = "none";
    if (toolsHeader) toolsHeader.style.display = "flex";
    if (aiHeader) aiHeader.style.display = "none";
    if (siteFooter) siteFooter.style.display = "block";
    if (tabTools) {
      tabTools.classList.add("active");
      tabTools.setAttribute("aria-selected", "true");
    }
    if (tabAi) {
      tabAi.classList.remove("active");
      tabAi.setAttribute("aria-selected", "false");
    }
    if (searchBox) searchBox.style.opacity = "1";
    localStorage.setItem("hekatools-active-mode", "tools");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function initModeSwitcher() {
  const tabTools = document.getElementById("tabBtnTools");
  const tabAi = document.getElementById("tabBtnAi");
  const backBtn = document.getElementById("btnBackToTools");

  if (tabTools) {
    tabTools.addEventListener("click", () => switchMode("tools"));
  }
  if (tabAi) {
    tabAi.addEventListener("click", () => switchMode("ai"));
  }
  if (backBtn) {
    backBtn.addEventListener("click", () => switchMode("tools"));
  }

  // Restore saved view mode preference
  const saved = localStorage.getItem("hekatools-active-mode");
  if (saved === "ai") {
    switchMode("ai");
  }
}

// ==========================================================================
// 2. Render Katalog Alat & Filter Kategori Bergaya Toolifix
// ==========================================================================
const TOOL_SVG_ICONS = {
  "youtube-clipper": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="18" rx="4" fill="#fee2e2"/><path d="M10 8L15 11.5L10 15V8Z" fill="#ef4444"/><circle cx="7" cy="18" r="2.5" stroke="#dc2626" stroke-width="1.6"/><circle cx="17" cy="18" r="2.5" stroke="#dc2626" stroke-width="1.6"/><path d="M8.8 16.2L15.2 9.8M15.2 16.2L8.8 9.8" stroke="#b91c1c" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  "media-downloader": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#eff6ff"/><path d="M12 4V14M12 14L8 10M12 14L16 10" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 17V18.5C5 19.3 5.7 20 6.5 20H17.5C18.3 20 19 19.3 19 18.5V17" stroke="#1d4ed8" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  "sticker-maker": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#ecfdf5"/><path d="M5 3H14L20 9V19C20 20.1 19.1 21 18 21H5C3.9 21 3 20.1 3 19V5C3 3.9 3.9 3 5 3Z" fill="#10b981"/><path d="M14 3V8C14 8.6 14.4 9 15 9H20" fill="#059669"/><circle cx="10" cy="14" r="2" fill="#ffffff"/></svg>`,
  "converter-file": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#f5f3ff"/><path d="M6 3H14L18 7V19C18 20.1 17.1 21 16 21H6C4.9 21 4 20.1 4 19V5C4 3.9 4.9 3 6 3Z" stroke="#7c3aed" stroke-width="1.8"/><path d="M9 12H15M15 12L12.5 9.5M15 12L12.5 14.5" stroke="#6d28d9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  "video-audio-converter": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#f0f9ff"/><rect x="9" y="4" width="6" height="10" rx="3" fill="#0284c7"/><path d="M6 11C6 14.3 8.7 17 12 17C15.3 17 18 14.3 18 11" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/><path d="M12 17V20M9 20H15" stroke="#0369a1" stroke-width="2" stroke-linecap="round"/></svg>`,
  "brat-maker": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="4" fill="#8ace00"/><text x="12" y="16" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="11" fill="#000000" text-anchor="middle" letter-spacing="-0.5">brat</text></svg>`,
  "remove-bg": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fff1f2"/><path d="M14.5 4.5L19.5 9.5L7.5 21.5H2.5V16.5L14.5 4.5Z" fill="#f43f5e"/><circle cx="17.5" cy="4.5" r="1" fill="#be123c"/><circle cx="21" cy="7.5" r="0.8" fill="#be123c"/><circle cx="12" cy="2.5" r="0.8" fill="#be123c"/></svg>`,
  "brat-video": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="3" fill="#0f172a"/><rect x="4" y="6" width="16" height="5" fill="#8ace00"/><polygon points="10,13 15,16 10,19" fill="#ffffff"/></svg>`,
  "quote-chat": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#ecfdf5"/><path d="M4 6C4 4.9 4.9 4 6 4H18C19.1 4 20 4.9 20 6V14C20 15.1 19.1 16 18 16H8L4 20V6Z" fill="#10b981"/><text x="12" y="13" font-family="Georgia, serif" font-weight="bold" font-size="14" fill="#ffffff" text-anchor="middle">“ ”</text></svg>`,
  "hdr-upscale": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#eff6ff"/><circle cx="12" cy="12" r="7" stroke="#2563eb" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#3b82f6"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/></svg>`,
  "recolor-photo": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fef3c7"/><path d="M12 3C7 3 3 7 3 12C3 16.5 6.5 20 11 20C12 20 12.8 19.2 12.8 18.2C12.8 17.7 12.6 17.3 12.3 17C12 16.7 11.8 16.3 11.8 15.8C11.8 14.8 12.6 14 13.6 14H15C18.3 14 21 11.3 21 8C21 5.2 17 3 12 3Z" fill="#f59e0b"/><circle cx="7" cy="9" r="1.5" fill="#ef4444"/><circle cx="11" cy="7" r="1.5" fill="#3b82f6"/><circle cx="16" cy="8" r="1.5" fill="#10b981"/></svg>`,
  "ai-chat": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#f0f9ff"/><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="url(#aiChatGrad)"/><defs><linearGradient id="aiChatGrad" x1="2" y1="2" x2="22" y2="22"><stop stop-color="#38bdf8"/><stop offset="0.5" stop-color="#2563eb"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs></svg>`,
  "ai-image-gen": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#faf5ff"/><rect x="4" y="4" width="16" height="12" rx="2" stroke="#9333ea" stroke-width="1.8"/><circle cx="8" cy="8" r="1.5" fill="#a855f7"/><path d="M4 14L8 10L14 16M12 13L15 10L20 14" stroke="#7e22ce" stroke-width="1.8" stroke-linecap="round"/><path d="M7 19L5 22M17 19L19 22M12 16V22" stroke="#6b21a8" stroke-width="2" stroke-linecap="round"/></svg>`,
  "ocr-scanner": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#ecfeff"/><path d="M4 8V5C4 4.4 4.4 4 5 4H8M16 4H19C19.6 4 20 4.4 20 5V8M20 16V19C20 19.6 19.6 20 19 20H16M8 20H5C4.4 20 4 19.6 4 19V16" stroke="#0891b2" stroke-width="2" stroke-linecap="round"/><line x1="4" y1="12" x2="20" y2="12" stroke="#06b6d4" stroke-width="2"/><text x="12" y="16" font-family="monospace" font-weight="bold" font-size="6" fill="#0e7490" text-anchor="middle">OCR</text></svg>`,
  "cek-pln": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fef9c3"/><rect x="5" y="4" width="14" height="16" rx="2" stroke="#0284c7" stroke-width="2"/><path d="M13 7L8 14H13L11 18L16 11H11L13 7Z" fill="#eab308" stroke="#ca8a04" stroke-width="1"/></svg>`,
  "qr-studio": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#f8fafc"/><rect x="4" y="4" width="6" height="6" fill="#0f172a"/><rect x="5" y="5" width="4" height="4" fill="#ffffff"/><rect x="6" y="6" width="2" height="2" fill="#0f172a"/><rect x="14" y="4" width="6" height="6" fill="#0f172a"/><rect x="15" y="5" width="4" height="4" fill="#ffffff"/><rect x="16" y="6" width="2" height="2" fill="#0f172a"/><rect x="4" y="14" width="6" height="6" fill="#0f172a"/><rect x="5" y="15" width="4" height="4" fill="#ffffff"/><rect x="6" y="16" width="2" height="2" fill="#0f172a"/><rect x="14" y="14" width="2" height="2" fill="#0f172a"/><rect x="18" y="14" width="2" height="2" fill="#0f172a"/><rect x="14" y="18" width="2" height="2" fill="#0f172a"/><rect x="18" y="18" width="2" height="2" fill="#0f172a"/><rect x="16" y="16" width="2" height="2" fill="#0f172a"/></svg>`,
  "tts-studio": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#f0fdf4"/><polygon points="4,9 8,9 13,5 13,19 8,15 4,15" fill="#16a34a"/><path d="M16 9C17 10 17.5 11 17.5 12C17.5 13 17 14 16 15M18.5 7C20.5 8.5 21.5 10.2 21.5 12C21.5 13.8 20.5 15.5 18.5 17" stroke="#15803d" stroke-width="2" stroke-linecap="round"/></svg>`,
  "shortlink-studio": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#eff6ff"/><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="#1d4ed8" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  "religi-hub": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#ecfdf5"/><path d="M12 3C8 6 6 9 6 12V20H18V12C18 9 16 6 12 3Z" fill="#10b981"/><path d="M10 20V15C10 13.9 10.9 13 12 13C13.1 13 14 13.9 14 15V20" fill="#047857"/><circle cx="12" cy="2" r="1.2" fill="#eab308"/></svg>`,
  "encyclopedia-hub": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#eff6ff"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="#2563eb" stroke-width="2"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="#3b82f6"/><line x1="8" y1="6" x2="16" y2="6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/><line x1="8" y1="10" x2="16" y2="10" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "geo-info": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fef3c7"/><circle cx="16" cy="8" r="4" fill="#f59e0b"/><path d="M6 16C4.3 16 3 14.7 3 13C3 11.4 4.2 10.1 5.8 10C6.3 8.3 7.9 7 9.8 7C11.8 7 13.4 8.2 14 9.9C14.3 9.9 14.7 9.9 15 10C16.7 10.4 18 11.9 18 13.7C18 15.6 16.5 17.1 14.6 17.1H6" fill="#94a3b8"/><line x1="7" y1="18" x2="6" y2="21" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round"/><line x1="11" y1="18" x2="10" y2="21" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "lyrics-finder": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#fff1f2"/><path d="M9 18V5L20 3V16" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="#f43f5e"/><circle cx="17" cy="16" r="3" fill="#f43f5e"/></svg>`
};

function getToolSvgIcon(toolId) {
  return TOOL_SVG_ICONS[toolId] || `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>`;
}

function createToolCardElement(tool) {
  const card = document.createElement("div");
  card.className = "tool-card";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Buka ${tool.name}`);
  card.onclick = () => handleToolAction(tool.action, tool);
  card.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToolAction(tool.action, tool);
    }
  };

  const subtagLabel = (tool.badge || tool.category || "ALAT").toUpperCase();

  card.innerHTML = `
    <div class="tool-card-body">
      <div class="tool-card-header">
        <div class="tool-icon-box ${tool.iconClass}">
          ${getToolSvgIcon(tool.id)}
        </div>
      </div>
      <h3 class="tool-card-title">${escapeHtml(tool.name)}</h3>
      <p class="tool-card-desc">${escapeHtml(tool.desc)}</p>
    </div>
    <div class="tool-card-footer">
      <span class="tool-subtag">${escapeHtml(subtagLabel)} TOOL</span>
      <button class="btn-run" type="button" aria-label="Buka ${escapeHtml(tool.name)}" onclick="event.stopPropagation(); handleToolAction('${tool.action}', ${JSON.stringify(tool).replace(/"/g, '&quot;')});">
        <span>Buka</span>
        <span class="btn-arrow">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </span>
      </button>
    </div>
  `;
  return card;
}

let activeFilterCategory = "all";
let currentSearchQuery = "";

function setFilterCategory(categoryKey, shouldScroll = false) {
  activeFilterCategory = categoryKey || "all";

  // Perbarui status aktif pada filter tab pills
  const tabPills = document.querySelectorAll(".popular-tab-pill");
  tabPills.forEach((p) => {
    const isMatch = (p.getAttribute("data-category") || "all") === activeFilterCategory;
    p.classList.toggle("active", isMatch);
    p.setAttribute("aria-selected", isMatch ? "true" : "false");
  });

  renderSuitesView();

  if (shouldScroll) {
    const popularSection = document.getElementById("popularToolsSection");
    if (popularSection) {
      popularSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

function renderSuitesView() {
  const container = document.getElementById("toolsContainer") || document.getElementById("toolsGrid");
  if (!container) return;
  container.innerHTML = "";

  const query = (currentSearchQuery || "").toLowerCase().trim();

  // Mode 1: Pencarian Aktif
  if (query) {
    const matchedTools = TOOLS_CATALOG.filter(
      (tool) =>
        tool.name.toLowerCase().includes(query) ||
        tool.desc.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query) ||
        (tool.badge && tool.badge.toLowerCase().includes(query))
    );

    if (matchedTools.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-muted); background: var(--surface); border: 1.5px solid var(--line); border-radius: var(--radius);">
          <div style="margin-bottom: 12px;"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity: 0.6;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div>
          <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 6px;">Tidak ada alat yang cocok dengan "${escapeHtml(query)}"</h3>
          <p style="font-size: 0.88rem; max-width: 480px; margin: 0 auto 16px auto; color: var(--text-muted);">Coba kata kunci lain seperti 'clipper', 'tiktok', 'brat', 'pdf', 'quran', atau 'cuaca'.</p>
          <button class="btn-outline" id="btnResetSearchPrompt" style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: var(--radius-sm); font-weight: 600; cursor: pointer;">
            Reset Pencarian
          </button>
        </div>
      `;
      const resetSearchBtn = container.querySelector("#btnResetSearchPrompt");
      if (resetSearchBtn) {
        resetSearchBtn.addEventListener("click", () => {
          const searchInput = document.getElementById("searchInput");
          if (searchInput) searchInput.value = "";
          currentSearchQuery = "";
          renderSuitesView();
        });
      }
      return;
    }

    matchedTools.forEach((tool) => {
      container.appendChild(createToolCardElement(tool));
    });
    return;
  }

  // Mode 2: Filter Berdasarkan Kategori / Suite Terpilih
  let filteredTools = [];
  if (activeFilterCategory === "all") {
    filteredTools = TOOLS_CATALOG;
  } else if (activeFilterCategory === "media-suite") {
    const suite = SUITES.find((s) => s.id === "media-suite");
    filteredTools = suite ? TOOLS_CATALOG.filter((t) => suite.toolIds.includes(t.id)) : TOOLS_CATALOG;
  } else if (activeFilterCategory === "ai-suite") {
    const suite = SUITES.find((s) => s.id === "ai-suite");
    filteredTools = suite ? TOOLS_CATALOG.filter((t) => suite.toolIds.includes(t.id)) : TOOLS_CATALOG;
  } else if (activeFilterCategory === "utilities-suite") {
    const suite = SUITES.find((s) => s.id === "utilities-suite");
    filteredTools = suite ? TOOLS_CATALOG.filter((t) => suite.toolIds.includes(t.id)) : TOOLS_CATALOG;
  } else if (activeFilterCategory === "converter") {
    filteredTools = TOOLS_CATALOG.filter((t) => t.category === "converter");
  } else if (activeFilterCategory === "sticker") {
    filteredTools = TOOLS_CATALOG.filter((t) => t.category === "sticker");
  } else {
    filteredTools = TOOLS_CATALOG.filter((t) => t.category === activeFilterCategory);
  }

  filteredTools.forEach((tool) => {
    container.appendChild(createToolCardElement(tool));
  });
}

function initCategoryPills() {
  // 1. Filter Tab Pills di Seksi Katalog Alat Populer
  const tabPills = document.querySelectorAll(".popular-tab-pill");
  tabPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.getAttribute("data-category") || "all";
      setFilterCategory(cat, false);
      pill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  });

  // 2. Banner Kartu Kategori di Seksi Browse Tools (Section 1)
  const bannerCards = document.querySelectorAll(".category-banner-card");
  bannerCards.forEach((card) => {
    card.addEventListener("click", () => {
      const target = card.getAttribute("data-suite") || card.getAttribute("data-category") || "all";
      setFilterCategory(target, true);
    });
  });

  // 3. Tombol Navigasi Carousel Kategori (Kiri/Kanan)
  const categoryTrack = document.getElementById("categoryCardsTrack");
  const btnPrev = document.getElementById("btnPrevCategory");
  const btnNext = document.getElementById("btnNextCategory");
  if (categoryTrack && btnPrev) {
    btnPrev.addEventListener("click", () => {
      categoryTrack.scrollBy({ left: -280, behavior: "smooth" });
    });
  }
  if (categoryTrack && btnNext) {
    btnNext.addEventListener("click", () => {
      categoryTrack.scrollBy({ left: 280, behavior: "smooth" });
    });
  }

  // 4. Menu Tautan Kategori di Header Navbar
  const navLinks = document.querySelectorAll(".nav-link-btn[data-category]");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = link.getAttribute("data-category") || "all";
      if (document.body.classList.contains("mode-ai")) {
        switchMode("tools");
      }
      setFilterCategory(cat, true);
    });
  });

  const navAiBtn = document.getElementById("navBtnSwitchAi");
  if (navAiBtn) {
    navAiBtn.addEventListener("click", (e) => {
      e.preventDefault();
      switchMode("ai");
    });
  }

  const mobileAiBtn = document.getElementById("mobileBtnSwitchAi");
  if (mobileAiBtn) {
    mobileAiBtn.addEventListener("click", (e) => {
      e.preventDefault();
      switchMode("ai");
    });
  }

  // 5. Tombol Jelajahi / Buka Semua Alat
  ["btnExploreTools", "btnBrowseAllTools", "btnViewAllFooter"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        setFilterCategory("all", true);
      });
    }
  });
}

function initNavPills() {
  // Global Cmd+K / Ctrl+K search shortcut
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const s = document.getElementById("searchInput");
      if (s) {
        s.focus();
        s.select();
      }
    }
  });
}

function openDownloaderWithUrl(url) {
  openModal("downloaderModal");
  const urlInput = document.getElementById("downloaderUrlInput");
  const platformSelect = document.getElementById("downloaderPlatform");
  if (urlInput) {
    urlInput.value = url;
    urlInput.dispatchEvent(new Event("input"));
  }
  if (platformSelect) {
    if (/tiktok\.com/i.test(url)) platformSelect.value = "tiktok";
    else if (/youtu\.be|youtube\.com/i.test(url)) platformSelect.value = "youtube";
    else if (/instagram\.com/i.test(url)) platformSelect.value = "instagram";
    else if (/facebook\.com|fb\.watch/i.test(url)) platformSelect.value = "facebook";
    else if (/capcut\.com/i.test(url)) platformSelect.value = "capcut";
    else if (/pinterest\.com|pin\.it/i.test(url)) platformSelect.value = "pinterest";
    else platformSelect.value = "auto";
    platformSelect.dispatchEvent(new Event("change"));
  }
  const processBtn = document.getElementById("btnProcessDownloader");
  if (processBtn) processBtn.click();
}

function initSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    renderSuitesView();
  });

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const val = searchInput.value.trim();
      if (/https?:\/\//i.test(val)) {
        openDownloaderWithUrl(val);
      }
    }
  });
}

function initQuickBar() {
  const quickInput = document.getElementById("quickUrlInput");
  const quickBtn = document.getElementById("quickProcessBtn");

  const handleProcess = () => {
    if (!quickInput) return;
    const url = quickInput.value.trim();
    if (!url) {
      alert("Silakan tempel atau masukkan tautan media terlebih dahulu!");
      quickInput.focus();
      return;
    }
    openDownloaderWithUrl(url);
  };

  if (quickBtn) {
    quickBtn.addEventListener("click", handleProcess);
  }

  if (quickInput) {
    quickInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleProcess();
      }
    });
  }

  // Fallback untuk tombol paste jika ada
  const pasteBtn = document.getElementById("btnPasteSearch");
  const searchInput = document.getElementById("searchInput");
  if (pasteBtn && searchInput) {
    pasteBtn.addEventListener("click", async () => {
      try {
        let text = "";
        if (navigator.clipboard && navigator.clipboard.readText) {
          text = await navigator.clipboard.readText();
        } else {
          text = prompt("Tempel tautan video atau ketik nama alat:") || "";
        }
        text = (text || "").trim();
        if (!text) return;

        searchInput.value = text;
        if (/https?:\/\//i.test(text)) {
          openDownloaderWithUrl(text);
        } else {
          currentSearchQuery = text;
          renderSuitesView();
        }
      } catch (err) {
        const text = prompt("Tempel tautan video atau ketik nama alat:") || "";
        if (text && text.trim()) {
          searchInput.value = text.trim();
          if (/https?:\/\//i.test(text)) {
            openDownloaderWithUrl(text.trim());
          } else {
            currentSearchQuery = text.trim();
            renderSuitesView();
          }
        }
      }
    });
  }
}

// ==========================================================================
// 3. Modal Management & Dispatcher
// ==========================================================================
function stopMediaInModal(modal) {
  if (!modal) return;
  const mediaElements = modal.querySelectorAll("video, audio");
  mediaElements.forEach((el) => {
    try {
      el.pause();
      el.currentTime = 0;
    } catch (e) {
      // ignore
    }
  });

  const iframes = modal.querySelectorAll("iframe");
  iframes.forEach((iframe) => {
    try {
      const src = iframe.src;
      iframe.src = src;
    } catch (e) {}
  });
}

function openModal(modalId) {
  // Matikan audio/video modal lain sebelum membuka modal baru
  document.querySelectorAll(".modal-overlay").forEach((m) => {
    if (m.id !== modalId) stopMediaInModal(m);
  });

  const modal = typeof modalId === "string" ? document.getElementById(modalId) : modalId;
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Kunci scroll background di Android & iOS
    document.body.classList.add("modal-open");
  }
}

function closeModal(modalId) {
  const modal = typeof modalId === "string" ? document.getElementById(modalId) : modalId;
  if (modal) {
    // Hentikan pemutaran audio/video seketika saat modal ditutup
    stopMediaInModal(modal);

    modal.classList.remove("active");
    // Pulihkan scroll jika tidak ada modal lain yang aktif
    if (document.querySelectorAll(".modal-overlay.active").length === 0) {
      document.body.style.overflow = "";
      document.body.classList.remove("modal-open");
    }
  }
}

function initModalCloseEvents() {
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close");
      closeModal(modalId);
    });
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.active").forEach((m) => {
        closeModal(m);
      });
    }
  });
}

function handleToolAction(action, tool) {
  if (action === "openDownloaderModal") {
    openModal("downloaderModal");
  } else if (action === "openClipperModal") {
    openClipperModal();
  } else if (
    action === "openTiktokModal" ||
    action === "openYoutubeModal" ||
    action === "openInstagramModal" ||
    action === "openFacebookModal" ||
    action === "openCapcutModal" ||
    action === "openPinterestModal"
  ) {
    openModal("downloaderModal");
    const platformSelect = document.getElementById("downloaderPlatform");
    if (platformSelect) {
      if (action === "openTiktokModal") platformSelect.value = "tiktok";
      else if (action === "openYoutubeModal") platformSelect.value = "youtube";
      else if (action === "openInstagramModal") platformSelect.value = "instagram";
      else if (action === "openFacebookModal") platformSelect.value = "facebook";
      else if (action === "openCapcutModal") platformSelect.value = "capcut";
      else if (action === "openPinterestModal") platformSelect.value = "pinterest";
      platformSelect.dispatchEvent(new Event("change"));
    }
  } else if (action === "openBratModal") openModal("bratModal");
  else if (action === "openRemoveBgModal") openModal("removeBgModal");
  else if (action === "openAiModal") switchMode("ai");
  else if (action === "openConverterModal") openModal("converterModal");
  else if (action === "openOcrModal") openModal("ocrModal");
  else if (action === "openConverterFileModal" || action === "openPdfModal") openModal("pdfModal");
  else if (action === "openDocToPdfModal") {
    openModal("pdfModal");
    const fromSel = document.getElementById("convertFromFile");
    const toSel = document.getElementById("convertToFile");
    if (fromSel && toSel) {
      fromSel.value = "word";
      toSel.value = "pdf";
      fromSel.dispatchEvent(new Event("change"));
    }
  } else if (action === "openPdfToDocModal") {
    openModal("pdfModal");
    const fromSel = document.getElementById("convertFromFile");
    const toSel = document.getElementById("convertToFile");
    if (fromSel && toSel) {
      fromSel.value = "pdf";
      toSel.value = "word";
      fromSel.dispatchEvent(new Event("change"));
    }
  }
  else if (action === "openBratVideoModal") openModal("bratVideoModal");
  else if (action === "openQuoteChatModal") openModal("quoteChatModal");
  else if (action === "openHdrModal") openModal("hdrModal");
  else if (action === "openRecolorModal") openModal("recolorModal");
  else if (action === "openStickerMakerModal") openModal("stickerMakerModal");
  else if (action === "openImageGenModal") openModal("imageGenModal");
  else if (action === "openQrStudioModal") openModal("qrStudioModal");
  else if (action === "openTtsModal") openModal("ttsStudioModal");
  else if (action === "openShortlinkModal") openModal("shortlinkModal");
  else if (action === "openReligiModal") openModal("religiModal");
  else if (action === "openEncyclopediaModal") openModal("encyclopediaModal");
  else if (action === "openGeoInfoModal") openModal("geoInfoModal");
  else if (action === "openLyricsModal") openModal("lyricsModal");
  else {
    alert(`Alat "${tool?.name || 'ini'}" siap digunakan.`);
  }
}

// ==========================================================================
// 4. Downloader Video & Media Studio (All-in-One Social Media Downloader)
// ==========================================================================
function initDownloaderStudio() {
  const platformSelect = document.getElementById("downloaderPlatform");
  const formatSelect = document.getElementById("downloaderFormat");
  const resolutionSelect = document.getElementById("downloaderResolution");
  const resolutionRow = document.getElementById("downloaderResolutionRow");
  const urlInput = document.getElementById("downloaderUrlInput");
  const pasteBtn = document.getElementById("btnPasteDownloaderUrl");
  const hintText = document.getElementById("downloaderHintText");
  const processBtn = document.getElementById("btnProcessDownloader");

  const idleState = document.getElementById("downloaderIdleState");
  const processingState = document.getElementById("downloaderProcessingState");
  const successState = document.getElementById("downloaderSuccessState");
  const mediaContainer = document.getElementById("downloaderMediaContainer");
  const resultTitle = document.getElementById("downloaderResultTitle");
  const sourceTag = document.getElementById("downloaderSourceTag");
  const downloadBtn = document.getElementById("btnDownloadMedia");
  const resetBtn = document.getElementById("btnResetDownloader");

  if (!processBtn) return;

  // Toggle visibilitas baris resolusi jika format yang dipilih adalah Audio (MP3)
  if (formatSelect && resolutionRow) {
    formatSelect.addEventListener("change", () => {
      resolutionRow.style.display = formatSelect.value === "audio" ? "none" : "flex";
    });
  }

  const platformConfigs = {
    auto: {
      placeholder: "Tempel tautan video dari TikTok, YouTube, Instagram, dll...",
      hint: "Mendukung link TikTok, YouTube, Instagram Reels, Facebook, CapCut, & Pinterest.",
      defaultFormat: "video",
    },
    tiktok: {
      placeholder: "Tempel link video TikTok (contoh: https://vt.tiktok.com/...)",
      hint: "Otomatis mengunduh video HD tanpa watermark atau audio MP3 jernih.",
      defaultFormat: "video",
    },
    youtube: {
      placeholder: "Tempel link YouTube (contoh: https://youtu.be/...)",
      hint: "Unduh video kualitas jernih atau konversi ke MP3.",
      defaultFormat: "video",
    },
    instagram: {
      placeholder: "Tempel link Instagram Reels / Post (contoh: https://www.instagram.com/reel/...)",
      hint: "Unduh reels, video feed, atau foto carousel tanpa watermark.",
      defaultFormat: "video",
    },
    facebook: {
      placeholder: "Tempel link video Facebook publik atau Watch...",
      hint: "Mendukung video publik Facebook kualitas HD atau SD.",
      defaultFormat: "video",
    },
    capcut: {
      placeholder: "Tempel link template CapCut (contoh: https://www.capcut.com/t/...)",
      hint: "Ekstrak template video CapCut bersih tanpa watermark.",
      defaultFormat: "video",
    },
    pinterest: {
      placeholder: "Tempel link Pinterest pin (contoh: https://pin.it/...)",
      hint: "Unduh foto kualitas tinggi atau video pin Pinterest.",
      defaultFormat: "video",
    },
  };

  function updatePlatformState() {
    const selected = platformSelect.value;
    const cfg = platformConfigs[selected] || platformConfigs.auto;
    urlInput.placeholder = cfg.placeholder;
    if (hintText) hintText.textContent = cfg.hint;
  }

  platformSelect.addEventListener("change", updatePlatformState);

  // Auto detect platform when user types or pastes if platform is 'auto'
  urlInput.addEventListener("input", () => {
    const val = urlInput.value.trim();
    if (platformSelect.value === "auto" && val) {
      if (/tiktok\.com/i.test(val)) {
        if (hintText) hintText.innerHTML = "Terdeteksi: <strong>TikTok</strong> (No Watermark / MP3)";
      } else if (/youtu\.be|youtube\.com/i.test(val)) {
        if (hintText) {
          hintText.innerHTML = 'Terdeteksi: <strong>YouTube</strong> (HD Video / MP3) • <a href="#" id="linkSwitchToClipper" style="color: var(--primary); text-decoration: underline; font-weight: 600;">Butuh Potong Klip Saja?</a>';
          const switchLink = document.getElementById("linkSwitchToClipper");
          if (switchLink) {
            switchLink.onclick = (e) => {
              e.preventDefault();
              closeModal("downloaderModal");
              openClipperModal(val);
            };
          }
        }
      } else if (/instagram\.com/i.test(val)) {
        if (hintText) hintText.innerHTML = "Terdeteksi: <strong>Instagram</strong> (Reels / Post)";
      } else if (/facebook\.com|fb\.watch/i.test(val)) {
        if (hintText) hintText.innerHTML = "Terdeteksi: <strong>Facebook</strong> (Video HD/SD)";
      } else if (/capcut\.com/i.test(val)) {
        if (hintText) hintText.innerHTML = "Terdeteksi: <strong>CapCut</strong> (Template Video)";
      } else if (/pinterest\.com|pin\.it/i.test(val)) {
        if (hintText) hintText.innerHTML = "Terdeteksi: <strong>Pinterest</strong> (Pin Foto / Video)";
      } else {
        if (hintText) hintText.textContent = platformConfigs.auto.hint;
      }
    }
  });

  // Tombol Paste / Tempel dari Clipboard
  if (pasteBtn) {
    pasteBtn.addEventListener("click", async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          urlInput.value = text.trim();
          urlInput.dispatchEvent(new Event("input"));
          urlInput.focus();
        }
      } catch (err) {
        urlInput.focus();
      }
    });
  }

  // Reset to idle state
  function resetStudio() {
    urlInput.value = "";
    mediaContainer.innerHTML = "";
    idleState.style.display = "block";
    processingState.style.display = "none";
    successState.style.display = "none";
    processBtn.disabled = false;
    processBtn.innerHTML = `<svg class="btn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg> Unduh Media Sekarang`;
    updatePlatformState();
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetStudio);
  }

  // Handle Process Download
  processBtn.addEventListener("click", async () => {
    const url = urlInput.value.trim();
    if (!url) {
      alert("Silakan masukkan tautan / URL media terlebih dahulu!");
      urlInput.focus();
      return;
    }

    const type = formatSelect.value || "video";
    const resolution = resolutionSelect ? resolutionSelect.value : "1080";

    idleState.style.display = "none";
    processingState.style.display = "block";
    successState.style.display = "none";
    processBtn.disabled = true;
    processBtn.innerHTML = "⏳ Sedang Mengunduh...";

    try {
      const res = await fetch("/api/tools/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, type, resolution }),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Gagal mengunduh media dari link tersebut.");
      }

      // Render media
      mediaContainer.innerHTML = "";
      const mediaSrc = data.previewUrl || data.downloadUrl || data.mediaBase64;
      if (data.mediaType === "audio" || type === "audio") {
        const audio = document.createElement("audio");
        audio.src = mediaSrc;
        audio.controls = true;
        audio.style.width = "100%";
        audio.style.margin = "10px 0";
        mediaContainer.appendChild(audio);
      } else if (data.mediaType === "image") {
        const img = document.createElement("img");
        img.src = mediaSrc;
        img.style.maxWidth = "100%";
        img.style.maxHeight = "240px";
        img.style.borderRadius = "8px";
        img.style.objectFit = "contain";
        mediaContainer.appendChild(img);
      } else {
        const video = document.createElement("video");
        video.src = mediaSrc;
        video.controls = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
        video.style.maxWidth = "100%";
        video.style.maxHeight = "min(200px, 32vh)";
        video.style.borderRadius = "8px";
        video.style.backgroundColor = "#000";
        mediaContainer.appendChild(video);
      }

      // Metadata title and platform badge
      resultTitle.textContent = data.title || "Media Siap Disimpan";
      const sourceMap = {
        tiktok: "TikTok",
        youtube: "▶️ YouTube",
        instagram: "Instagram",
        facebook: "Facebook",
        capcut: "CapCut",
        pinterest: "Pinterest",
        ytdlp: "Web Media",
      };
      sourceTag.textContent = sourceMap[data.source] || "Media Diunduh";

      // Download button
      const defName = type === "audio" ? "audio_download.mp3" : "video_download.mp4";
      downloadBtn.href = data.downloadUrl || data.mediaBase64;
      downloadBtn.download = data.filename || defName;

      processingState.style.display = "none";
      successState.style.display = "block";

      // Auto-scroll smooth ke tombol download agar langsung terlihat jelas dan siap ditekan di layar mobile
      setTimeout(() => {
        downloadBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 120);
    } catch (err) {
      alert(`Gagal: ${err.message}`);
      idleState.style.display = "block";
      processingState.style.display = "none";
      successState.style.display = "none";
    } finally {
      processBtn.disabled = false;
      processBtn.innerHTML = `<svg class="btn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px; vertical-align: -2px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg> Unduh Media Sekarang`;
    }
  });

  urlInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") processBtn.click();
  });
}

// ==========================================================================
// 4b. YouTube Clipper & Trimmer Studio (Potong klip video tanpa unduh full)
// ==========================================================================
function openClipperModal(initialUrl = "") {
  openModal("clipperModal");
  if (initialUrl) {
    const input = document.getElementById("clipperUrlInput");
    if (input) {
      input.value = initialUrl;
      input.dispatchEvent(new Event("input"));
      const checkBtn = document.getElementById("btnCheckClipperMeta");
      if (checkBtn) checkBtn.click();
    }
  }
}

function initClipperStudio() {
  const urlInput = document.getElementById("clipperUrlInput");
  const pasteBtn = document.getElementById("btnPasteClipperUrl");
  const checkBtn = document.getElementById("btnCheckClipperMeta");
  const metaCard = document.getElementById("clipperMetaCard");
  const metaThumb = document.getElementById("clipperMetaThumb");
  const metaTitle = document.getElementById("clipperMetaTitle");
  const metaAuthor = document.getElementById("clipperMetaAuthor");
  const metaDurationBadge = document.getElementById("clipperMetaDurationBadge");

  const startTimeInput = document.getElementById("clipperStartTime");
  const endTimeInput = document.getElementById("clipperEndTime");
  const presetBtns = document.querySelectorAll(".preset-clip-btn");
  const durationText = document.getElementById("clipperDurationText");
  const durationTag = document.getElementById("clipperDurationTag");
  const formatSelect = document.getElementById("clipperFormat");
  const resolutionSelect = document.getElementById("clipperResolution");
  const resolutionCol = document.getElementById("clipperResolutionCol");
  const processBtn = document.getElementById("btnProcessClipper");

  const idleState = document.getElementById("clipperIdleState");
  const processingState = document.getElementById("clipperProcessingState");
  const successState = document.getElementById("clipperSuccessState");
  const mediaContainer = document.getElementById("clipperMediaContainer");
  const resultTitle = document.getElementById("clipperResultTitle");
  const resultTag = document.getElementById("clipperResultTag");
  const downloadBtn = document.getElementById("btnDownloadClip");
  const resetBtn = document.getElementById("btnResetClipper");

  if (!processBtn) return;

  // Toggle visibilitas pilihan resolusi jika format audio dipilih
  if (formatSelect && resolutionCol) {
    formatSelect.addEventListener("change", () => {
      resolutionCol.style.display = formatSelect.value === "audio" ? "none" : "block";
    });
  }

  function parseSec(str) {
    if (typeof str === "number") return Math.max(0, Math.floor(str));
    if (!str || typeof str !== "string") return 0;
    const clean = str.trim().replace(/^[\*\s]+/, "");
    if (/^\d+(\.\d+)?$/.test(clean)) return Math.max(0, Math.floor(parseFloat(clean)));
    const parts = clean.split(":").map((p) => parseFloat(p) || 0);
    if (parts.length === 3) return Math.max(0, Math.floor(parts[0] * 3600 + parts[1] * 60 + parts[2]));
    if (parts.length === 2) return Math.max(0, Math.floor(parts[0] * 60 + parts[1]));
    return 0;
  }

  function formatSec(seconds) {
    const s = Math.max(0, Math.floor(seconds || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    return `${pad(mins)}:${pad(secs)}`;
  }

  function updateDurationDisplay() {
    const start = parseSec(startTimeInput.value);
    const end = parseSec(endTimeInput.value);

    if (!endTimeInput.value.trim()) {
      if (durationText) durationText.textContent = "Durasi klip: belum ditentukan";
      if (durationTag) {
        durationTag.className = "tool-badge badge-blue";
        durationTag.textContent = "Batas Maks 15 Menit";
      }
      return;
    }

    if (end <= start) {
      if (durationText) durationText.textContent = "Waktu selesai harus lebih besar dari waktu mulai";
      if (durationTag) {
        durationTag.className = "tool-badge badge-rose";
        durationTag.textContent = "Perlu Diperbaiki";
      }
      return;
    }

    const diff = end - start;
    if (diff > 15 * 60) {
      if (durationText) durationText.textContent = `Durasi klip: ${formatSec(diff)} (Melebihi batas)`;
      if (durationTag) {
        durationTag.className = "tool-badge badge-rose";
        durationTag.textContent = "Maksimal 15 Menit!";
      }
    } else {
      if (durationText) durationText.textContent = `Durasi klip: ${formatSec(diff)} (${diff} detik)`;
      if (durationTag) {
        durationTag.className = "tool-badge badge-mint";
        durationTag.textContent = "Aman & Cepat";
      }
    }
  }

  if (startTimeInput) startTimeInput.addEventListener("input", updateDurationDisplay);
  if (endTimeInput) endTimeInput.addEventListener("input", updateDurationDisplay);

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const addSeconds = parseInt(btn.getAttribute("data-sec"), 10) || 60;
      const start = parseSec(startTimeInput.value);
      const newEnd = start + addSeconds;
      endTimeInput.value = formatSec(newEnd);
      updateDurationDisplay();
    });
  });

  if (pasteBtn) {
    pasteBtn.addEventListener("click", async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          urlInput.value = text.trim();
          urlInput.focus();
          checkVideoMetadata();
        }
      } catch (e) {
        urlInput.focus();
      }
    });
  }

  async function checkVideoMetadata() {
    const url = urlInput.value.trim();
    if (!url) return;

    if (!/(?:youtube\.com|youtu\.be)/i.test(url)) {
      alert("Masukkan tautan YouTube yang sah (youtube.com atau youtu.be)");
      return;
    }

    const originalBtnText = checkBtn.innerHTML;
    checkBtn.disabled = true;
    checkBtn.innerHTML = "⏳ Memeriksa...";

    try {
      const res = await fetch("/api/tools/clipper/info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal mengambil rincian video.");

      const meta = data.data;
      if (metaThumb) metaThumb.src = meta.thumbnail;
      if (metaTitle) metaTitle.textContent = meta.title;
      if (metaAuthor) metaAuthor.textContent = meta.author;
      if (metaDurationBadge) metaDurationBadge.textContent = `Total: ${meta.durationFormatted}`;
      if (metaCard) metaCard.style.display = "flex";

      if (!endTimeInput.value.trim() && meta.duration > 0) {
        const start = parseSec(startTimeInput.value);
        const autoEnd = Math.min(start + 60, meta.duration);
        endTimeInput.value = formatSec(autoEnd);
        updateDurationDisplay();
      }
    } catch (err) {
      alert(`Gagal memeriksa video: ${err.message}`);
    } finally {
      checkBtn.disabled = false;
      checkBtn.innerHTML = originalBtnText;
    }
  }

  if (checkBtn) {
    checkBtn.addEventListener("click", checkVideoMetadata);
  }

  if (urlInput) {
    urlInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        checkVideoMetadata();
      }
    });
  }

  processBtn.addEventListener("click", async () => {
    const url = urlInput.value.trim();
    if (!url) {
      alert("Silakan masukkan tautan video YouTube terlebih dahulu!");
      urlInput.focus();
      return;
    }

    const startTime = startTimeInput.value.trim() || "00:00:00";
    const endTime = endTimeInput.value.trim();
    if (!endTime) {
      alert("Silakan tentukan waktu selesai klip (contoh: 00:02:30)!");
      endTimeInput.focus();
      return;
    }

    const startSec = parseSec(startTime);
    const endSec = parseSec(endTime);
    if (endSec <= startSec) {
      alert("Waktu selesai harus lebih besar daripada waktu mulai!");
      endTimeInput.focus();
      return;
    }

    if (endSec - startSec > 15 * 60) {
      alert("Maksimal durasi klip adalah 15 menit per pemotongan agar server tetap cepat!");
      return;
    }

    const format = formatSelect.value;
    const resolution = resolutionSelect ? resolutionSelect.value : "1080";

    idleState.style.display = "none";
    successState.style.display = "none";
    processingState.style.display = "block";
    processBtn.disabled = true;
    processBtn.innerHTML = "⏳ Sedang Memotong...";

    try {
      const res = await fetch("/api/tools/clipper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          startTime,
          endTime,
          format,
          resolution,
        }),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Gagal memproses klip.");
      }

      mediaContainer.innerHTML = "";
      if (format === "audio") {
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.autoplay = true;
        audio.src = data.previewUrl;
        audio.style.width = "100%";
        audio.style.marginTop = "10px";
        audio.style.marginBottom = "10px";
        mediaContainer.appendChild(audio);
      } else {
        const video = document.createElement("video");
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.src = data.previewUrl;
        video.style.width = "100%";
        video.style.maxHeight = "280px";
        video.style.borderRadius = "8px";
        video.style.backgroundColor = "#000";
        mediaContainer.appendChild(video);
      }

      if (resultTitle) resultTitle.textContent = data.title;
      if (resultTag) {
        const sizeMb = (data.size / (1024 * 1024)).toFixed(1);
        resultTag.textContent = `Klip ${data.durationFormatted} (${format === "audio" ? "MP3" : "MP4"}) • ${sizeMb} MB`;
      }

      if (downloadBtn) {
        downloadBtn.href = data.downloadUrl;
        downloadBtn.setAttribute("download", data.filename);
        downloadBtn.innerHTML = `${BTN_SVGS.download} Unduh Klip ${format === "audio" ? "Audio MP3" : "Video MP4"}`;
      }

      processingState.style.display = "none";
      successState.style.display = "block";

      setTimeout(() => {
        downloadBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 120);
    } catch (err) {
      alert(`Gagal memotong klip: ${err.message}`);
      processingState.style.display = "none";
      idleState.style.display = "block";
    } finally {
      processBtn.disabled = false;
      processBtn.innerHTML = `${BTN_SVGS.scissors} Potong Video Klip`;
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      mediaContainer.innerHTML = "";
      successState.style.display = "none";
      idleState.style.display = "block";
      startTimeInput.focus();
    });
  }
}

// ==========================================================================
// 5. Brat Sticker Studio (Live 2-Kolom Preview)
// ==========================================================================
function initBratStudio() {
  const chipsContainer = document.getElementById("bratColorChips");
  const textInput = document.getElementById("bratTextInput");
  const generateBtn = document.getElementById("btnGenerateBrat");
  const previewImg = document.getElementById("bratPreviewImg");
  const placeholder = document.getElementById("bratPreviewPlaceholder");
  const downloadBtn = document.getElementById("btnDownloadBrat");

  if (!generateBtn) return;

  chipsContainer.innerHTML = "";
  Object.entries(BRAT_COLORS).forEach(([name, hex], idx) => {
    const chip = document.createElement("div");
    chip.className = `color-chip ${idx === 0 ? "active" : ""}`;
    chip.style.backgroundColor = hex;
    chip.title = name;
    chip.onclick = () => {
      document.querySelectorAll(".color-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentBratColor = hex;
    };
    chipsContainer.appendChild(chip);
  });

  generateBtn.addEventListener("click", async () => {
    const text = textInput.value.trim();
    if (!text) {
      alert("Tulis kata-kata untuk stiker Brat!");
      return;
    }

    generateBtn.textContent = "⏳ Merender Kanvas...";
    generateBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/brat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, bgColor: currentBratColor }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Gagal merender gambar");
      }

      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);

      previewImg.src = objectUrl;
      previewImg.style.display = "block";
      placeholder.style.display = "none";

      downloadBtn.href = objectUrl;
      downloadBtn.download = `brat_${Date.now()}.png`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Terjadi kesalahan: ${err.message}`);
    } finally {
      generateBtn.innerHTML = `${BTN_SVGS.bolt} Buat Stiker Sekarang`;
      generateBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 6. Remove BG Studio (2-Kolom dengan Checkerboard)
// ==========================================================================
function initRemoveBgStudio() {
  const fileInput = document.getElementById("rbFileInput");
  const processBtn = document.getElementById("btnProcessRb");
  const placeholder = document.getElementById("rbPlaceholder");
  const resultImg = document.getElementById("rbResultImg");
  const downloadBtn = document.getElementById("btnDownloadRb");

  if (!processBtn) return;
  let base64Image = null;

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      base64Image = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    if (!base64Image) {
      alert("Pilih foto terlebih dahulu!");
      return;
    }

    processBtn.textContent = "⏳ Menghapus Background (AI)...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/removebg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Image }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal menghapus background");

      placeholder.style.display = "none";
      resultImg.src = data.image;
      resultImg.style.display = "block";
      downloadBtn.href = data.image;
      downloadBtn.download = `removebg_${Date.now()}.png`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Hapus Background Otomatis`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 7. AI Smart Assistant Studio (2-Kolom Prompt & Response)
// ==========================================================================
function initAiStudio() {
  const providerSelect = document.getElementById("aiProviderSelect");
  const promptInput = document.getElementById("chatPromptInput");
  const sendBtn = document.getElementById("btnSendAi");
  const placeholder = document.getElementById("aiPlaceholder");
  const responseText = document.getElementById("aiResponseText");
  const copyBtn = document.getElementById("btnCopyAi");

  if (!sendBtn) return;

  sendBtn.addEventListener("click", async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
      alert("Ketik pertanyaan untuk AI!");
      return;
    }

    sendBtn.textContent = "⏳ Memikirkan Jawaban...";
    sendBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, provider: providerSelect.value }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal memanggil AI");

      placeholder.style.display = "none";
      responseText.textContent = data.answer || "Tidak ada respons.";
      responseText.style.display = "block";
      copyBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      sendBtn.innerHTML = `${BTN_SVGS.send} Kirim ke AI Assistant`;
      sendBtn.disabled = false;
    }
  });

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(responseText.textContent);
    const old = copyBtn.textContent;
    copyBtn.textContent = "Jawaban Berhasil Disalin!";
    setTimeout(() => {
      copyBtn.textContent = old;
    }, 2000);
  });
}

// ==========================================================================
// 7B. Mode AI Google (Serba Tahu) - Chat Bubble Engine (Tanpa Foto Profil)
// ==========================================================================
function initGoogleAiMode() {
  const input = document.getElementById("googleAiInput");
  const sendBtn = document.getElementById("btnSendGoogleAi");
  const modelSelect = document.getElementById("googleAiModelSelect");
  const dockModelSelect = document.getElementById("googleAiModelSelectDock");
  const dockModelText = document.getElementById("dockModelText");
  const messagesList = document.getElementById("googleAiMessagesList");
  const welcomeBox = document.getElementById("googleAiWelcome");
  const chatViewport = document.getElementById("googleAiChatViewport");
  const clearBtn = document.getElementById("btnClearAiChat");
  const btnPlus = document.getElementById("btnDockPlus");
  const plusMenu = document.getElementById("dockPlusMenu");
  const micBtn = document.getElementById("btnDockMic");
  const fileInput = document.getElementById("aiFileInput");
  const cameraInput = document.getElementById("aiCameraInput");
  const attachmentPreview = document.getElementById("aiAttachmentPreview");
  const attachmentThumbImg = document.getElementById("attachmentThumbImg");
  const attachmentThumbIcon = document.getElementById("attachmentThumbIcon");
  const attachmentName = document.getElementById("attachmentName");
  const attachmentSize = document.getElementById("attachmentSize");
  const btnRemoveAttachment = document.getElementById("btnRemoveAttachment");

  let currentAiMedia = null;

  if (!input || !sendBtn) return;

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function clearAiAttachment() {
    currentAiMedia = null;
    if (attachmentPreview) attachmentPreview.style.display = "none";
    if (attachmentThumbImg) {
      attachmentThumbImg.src = "";
      attachmentThumbImg.style.display = "none";
    }
    if (attachmentThumbIcon) {
      attachmentThumbIcon.style.display = "none";
      attachmentThumbIcon.textContent = "DOC";
    }
    if (fileInput) fileInput.value = "";
    if (cameraInput) cameraInput.value = "";
    if (input) input.placeholder = "Tanyakan apa saja...";
  }

  function handleAiFileSelected(file) {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      alert("Ukuran file terlalu besar. Maksimal 25 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result;
      const isImage = file.type.startsWith("image/");
      const ext = file.name.split(".").pop().toLowerCase();

      currentAiMedia = {
        base64,
        mimeType: file.type || (isImage ? "image/jpeg" : "application/octet-stream"),
        name: file.name,
        size: formatBytes(file.size),
        ext,
        isImage,
      };

      if (attachmentName) attachmentName.textContent = file.name;
      if (attachmentSize) attachmentSize.textContent = `${formatBytes(file.size)} • Siap di-solve AI`;

      if (isImage) {
        if (attachmentThumbImg) {
          attachmentThumbImg.src = base64;
          attachmentThumbImg.style.display = "block";
        }
        if (attachmentThumbIcon) attachmentThumbIcon.style.display = "none";
      } else {
        if (attachmentThumbImg) attachmentThumbImg.style.display = "none";
        if (attachmentThumbIcon) {
          let icon = (ext || "DOC").toUpperCase();
          
          attachmentThumbIcon.textContent = icon;
          attachmentThumbIcon.style.display = "flex";
        }
      }

      if (attachmentPreview) attachmentPreview.style.display = "flex";
      input.focus();
      if (!input.value.trim()) {
        input.placeholder = isImage
          ? "Ketik instruksi/soal untuk foto ini (atau kirim langsung)..."
          : "Ketik instruksi pengerjaan untuk dokumen ini...";
      }
    };
    reader.readAsDataURL(file);
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleAiFileSelected(e.target.files[0]);
      }
    });
  }

  if (cameraInput) {
    cameraInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleAiFileSelected(e.target.files[0]);
      }
    });
  }

  if (btnRemoveAttachment) {
    btnRemoveAttachment.addEventListener("click", (e) => {
      e.stopPropagation();
      clearAiAttachment();
    });
  }

  // ========================================================================
  // PERSISTENSI OBROLAN & MANAJEMEN UUID SESI PENGGUNA (Client Isolation)
  // ========================================================================
  const CHAT_STORAGE_KEY = "hekatools_ai_chat_history";

  function getOrCreateSessionId() {
    let sid = localStorage.getItem("hekatools_ai_session_id");
    if (!sid) {
      sid = (typeof crypto !== "undefined" && crypto.randomUUID)
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      localStorage.setItem("hekatools_ai_session_id", sid);
    }
    return sid;
  }

  function resetSessionId() {
    const sid = (typeof crypto !== "undefined" && crypto.randomUUID)
      ? crypto.randomUUID()
      : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem("hekatools_ai_session_id", sid);
    return sid;
  }

  function saveChatToStorage() {
    try {
      const messages = [];
      messagesList.querySelectorAll(".chat-msg-wrapper").forEach((el) => {
        const isUser = el.classList.contains("user-wrapper");
        const bubble = el.querySelector(".google-chat-bubble");
        if (!bubble) return;

        if (isUser) {
          const textEl = el.querySelector(".user-bubble-text");
          const mediaEl = el.querySelector(".user-bubble-media img");
          messages.push({
            isUser: true,
            text: textEl ? textEl.innerHTML : "",
            imageSrc: mediaEl ? mediaEl.src : null,
          });
        } else {
          const textEl = el.querySelector(".ai-bubble-text");
          const thinkBadge = el.querySelector(".ai-think-badge");
          const headerTag = el.querySelector(".ai-header-tag");
          const rawAnswer = el.dataset.rawAnswer || (textEl ? textEl.textContent : "");
          messages.push({
            isUser: false,
            html: textEl ? textEl.innerHTML : "",
            rawAnswer,
            thinkTime: thinkBadge ? thinkBadge.textContent : "",
            engineName: headerTag ? headerTag.textContent : "Google AI",
          });
        }
      });
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch (err) {
      console.warn("[app] Gagal menyimpan riwayat chat:", err);
    }
  }

  function loadChatFromStorage() {
    try {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      if (!saved) return;
      const messages = JSON.parse(saved);
      if (!Array.isArray(messages) || messages.length === 0) return;

      if (welcomeBox) welcomeBox.style.display = "none";
      messagesList.innerHTML = "";

      messages.forEach((msg) => {
        const wrapper = document.createElement("div");
        wrapper.className = `chat-msg-wrapper ${msg.isUser ? "user-wrapper" : "ai-wrapper"}`;

        if (msg.isUser) {
          let mediaHtml = "";
          if (msg.imageSrc) {
            mediaHtml = `<div class="user-bubble-media"><img class="user-bubble-img" src="${msg.imageSrc}" alt="Lampiran"></div>`;
          }
          wrapper.innerHTML = `
            <div class="google-chat-bubble user-chat-bubble">
              ${mediaHtml}
              ${msg.text ? `<div class="user-bubble-text">${msg.text}</div>` : ""}
            </div>
          `;
        } else {
          wrapper.dataset.rawAnswer = msg.rawAnswer || "";
          wrapper.innerHTML = `
            <div class="google-chat-bubble ai-chat-bubble">
              <div class="ai-bubble-header">
                <span class="ai-header-tag">${escapeHtml(msg.engineName || "Google AI")}</span>
                <span class="ai-think-badge">${escapeHtml(msg.thinkTime || "Tersimpan")}</span>
              </div>
              <div class="ai-bubble-text">${msg.html || ""}</div>
              <div class="ai-bubble-actions">
                <button class="btn-ai-action btn-copy-answer" title="Salin Jawaban"><span>Salin</span></button>
                <button class="btn-ai-action btn-speak-answer" title="Dengarkan Suara (TTS)"><span>Dengarkan</span></button>
              </div>
            </div>
          `;
          bindBubbleActionEvents(wrapper, msg.rawAnswer || "", "", null, msg.engineName);
        }
        messagesList.appendChild(wrapper);
      });
      scrollToBottom();
    } catch (err) {
      console.warn("[app] Gagal memulihkan riwayat chat:", err);
    }
  }

  // Sync Model Select antara Navbar dan Dock Pill
  const updateModelSelection = (val) => {
    let label = "Gemini 3.1";
    const activeSel = (dockModelSelect && dockModelSelect.value === val) ? dockModelSelect : (modelSelect || dockModelSelect);
    if (activeSel && activeSel.selectedOptions?.[0]) {
      label = activeSel.selectedOptions[0].getAttribute("data-short") || 
              activeSel.selectedOptions[0].textContent.split(" (")[0].trim();
    } else if (val) {
      if (val.startsWith("groq")) label = "Groq Llama";
      else if (val.startsWith("deepseek")) label = "DeepSeek";
      else if (val.startsWith("mistral") || val.startsWith("codestral")) label = "Mistral";
      else label = "Gemini 3.1";
    }
    if (dockModelText) dockModelText.textContent = label;
    if (dockModelSelect && dockModelSelect.value !== val) dockModelSelect.value = val;
    if (modelSelect && modelSelect.value !== val) modelSelect.value = val;
  };

  if (dockModelSelect) {
    dockModelSelect.addEventListener("change", (e) => updateModelSelection(e.target.value));
  }
  if (modelSelect) {
    modelSelect.addEventListener("change", (e) => updateModelSelection(e.target.value));
  }

  // Tombol Plus (+) & Quick Popover Menu (Gaya Google Gemini)
  if (btnPlus && plusMenu) {
    const togglePlusMenu = (show) => {
      const willShow = show !== undefined ? show : (plusMenu.style.display !== "flex");
      plusMenu.style.display = willShow ? "flex" : "none";
      if (willShow) {
        btnPlus.classList.add("active");
      } else {
        btnPlus.classList.remove("active");
      }
    };

    btnPlus.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlusMenu();
    });

    plusMenu.querySelectorAll(".dock-menu-item").forEach((item) => {
      item.addEventListener("click", () => {
        const action = item.getAttribute("data-action");
        if (action === "upload-image") {
          if (fileInput) {
            fileInput.accept = "image/*";
            fileInput.click();
          }
        } else if (action === "camera-image") {
          if (cameraInput) {
            cameraInput.click();
          }
        } else if (action === "upload-doc") {
          if (fileInput) {
            fileInput.accept = ".pdf,.txt,.doc,.docx,.xlsx,.ppt,.pptx";
            fileInput.click();
          }
        } else if (action === "prompt") {
          const textToInsert = item.getAttribute("data-insert") || "";
          input.value = textToInsert;
          input.focus();
          input.dispatchEvent(new Event("input"));
        } else if (action === "modal") {
          const modalId = item.getAttribute("data-modal");
          if (modalId && typeof openModal === "function") {
            openModal(modalId);
          }
        } else {
          const textToInsert = item.getAttribute("data-insert") || "";
          input.value = textToInsert;
          input.focus();
          input.dispatchEvent(new Event("input"));
        }
        togglePlusMenu(false);
      });
    });

    document.addEventListener("click", (e) => {
      if (!btnPlus.contains(e.target) && !plusMenu.contains(e.target)) {
        togglePlusMenu(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && plusMenu.style.display === "flex") {
        togglePlusMenu(false);
      }
    });
  }

  // Tombol Mikrofon Dikte Suara (Web Speech API)
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;

  if (SpeechRecognition && micBtn) {
    recognition = new SpeechRecognition();
    recognition.lang = "id-ID";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      isListening = true;
      micBtn.classList.add("listening");
      micBtn.title = "Mendengarkan suara... klik untuk berhenti";
      input.placeholder = "Mendengarkan suara...";
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      input.value = transcript;
      input.dispatchEvent(new Event("input"));
    };

    recognition.onend = () => {
      isListening = false;
      micBtn.classList.remove("listening");
      micBtn.title = "Dikte Suara (Mikrofon)";
      input.placeholder = "Tanyakan apa saja...";
    };

    recognition.onerror = () => {
      isListening = false;
      micBtn.classList.remove("listening");
      micBtn.title = "Dikte Suara (Mikrofon)";
      input.placeholder = "Tanyakan apa saja...";
    };

    micBtn.addEventListener("click", () => {
      if (isListening) {
        recognition.stop();
      } else {
        try {
          recognition.start();
        } catch (err) {
          console.warn("Speech recognition error:", err);
        }
      }
    });
  } else if (micBtn) {
    micBtn.addEventListener("click", () => {
      alert("Fitur dikte suara membutuhkan browser dengan dukungan Speech Recognition (seperti Google Chrome).");
    });
  }

  // Auto-resize textarea
  input.addEventListener("input", () => {
    input.style.height = "28px";
    if (input.value.trim() !== "") {
      input.style.height = Math.min(input.scrollHeight, 130) + "px";
    }
  });

  // Enter to send (Shift+Enter for newline)
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendPrompt();
    }
  });

  sendBtn.addEventListener("click", () => handleSendPrompt());

  // Quick Prompt Cards
  document.querySelectorAll(".quick-prompt-card").forEach((card) => {
    card.addEventListener("click", () => {
      const prompt = card.getAttribute("data-prompt");
      if (prompt) {
        input.value = prompt;
        input.dispatchEvent(new Event("input"));
        handleSendPrompt();
      }
    });
  });

  // Clear Chat Button (Bersihkan riwayat & reset UUID sesi obrolan)
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (!messagesList || messagesList.children.length === 0) return;
      if (confirm("Hapus semua riwayat percakapan Mode AI Google?")) {
        messagesList.innerHTML = "";
        localStorage.removeItem(CHAT_STORAGE_KEY);
        resetSessionId();
        if (welcomeBox) welcomeBox.style.display = "block";
      }
    });
  }

  // Export Chat Dropdown & Export Engine
  const exportToggleBtn = document.getElementById("btnExportChatToggle");
  const exportDropdown = document.getElementById("exportChatDropdown");

  if (exportToggleBtn && exportDropdown) {
    exportToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isVisible = exportDropdown.style.display === "flex";
      exportDropdown.style.display = isVisible ? "none" : "flex";
    });

    document.addEventListener("click", (e) => {
      if (!exportToggleBtn.contains(e.target) && !exportDropdown.contains(e.target)) {
        exportDropdown.style.display = "none";
      }
    });

    const exportOptions = exportDropdown.querySelectorAll(".export-option-btn");
    exportOptions.forEach(btn => {
      btn.addEventListener("click", () => {
        exportDropdown.style.display = "none";
        const type = btn.getAttribute("data-export-type");
        exportAiChat(type);
      });
    });
  }

  function exportAiChat(type) {
    if (!messagesList || messagesList.children.length === 0) {
      alert("Belum ada pesan dalam riwayat percakapan untuk diekspor!");
      return;
    }

    if (type === "pdf") {
      window.print();
      return;
    }

    const bubbles = messagesList.querySelectorAll(".google-chat-row");
    let exportText = "";
    const nowStr = new Date().toLocaleString("id-ID");

    if (type === "markdown") {
      exportText += `# Catatan Obrolan - HekaTools AI\n\n`;
      exportText += `*Dibuat pada: ${nowStr}*\n\n---\n\n`;

      bubbles.forEach(row => {
        const isUser = row.classList.contains("user-chat-row");
        const userText = row.querySelector(".user-chat-bubble")?.textContent?.trim() || "";
        const aiBubble = row.querySelector(".ai-chat-bubble");
        const aiHeader = row.querySelector(".ai-header-tag")?.textContent?.trim() || "AI Assistant";

        if (isUser) {
          exportText += `### Anda:\n${userText}\n\n`;
        } else if (aiBubble) {
          const aiRaw = aiBubble.getAttribute("data-raw-answer") || aiBubble.querySelector(".ai-bubble-text")?.innerText || "";
          exportText += `### ${aiHeader}:\n${aiRaw}\n\n---\n\n`;
        }
      });

      const blob = new Blob([exportText], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hekatools_ai_chat_${Date.now()}.md`;
      a.click();
      URL.revokeObjectURL(url);
    } else if (type === "txt") {
      exportText += `CATATAN OBROLAN - HEKATOOLS AI\n`;
      exportText += `Waktu: ${nowStr}\n`;
      exportText += `=========================================\n\n`;

      bubbles.forEach(row => {
        const isUser = row.classList.contains("user-chat-row");
        const userText = row.querySelector(".user-chat-bubble")?.textContent?.trim() || "";
        const aiBubble = row.querySelector(".ai-chat-bubble");
        const aiHeader = row.querySelector(".ai-header-tag")?.textContent?.trim() || "AI Assistant";

        if (isUser) {
          exportText += `[ANDA]:\n${userText}\n\n`;
        } else if (aiBubble) {
          const aiText = aiBubble.querySelector(".ai-bubble-text")?.innerText || "";
          exportText += `[${aiHeader.toUpperCase()}]:\n${aiText}\n\n-----------------------------------------\n\n`;
        }
      });

      const blob = new Blob([exportText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hekatools_ai_chat_${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  // Lightweight, multi-language syntax highlighter engine (One Dark / VS Code style)
  function syntaxHighlightCode(code, lang) {
    if (!code) return "";
    const language = (lang || "code").toLowerCase();

    function escapeHtml(s) {
      return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    // 1. JSON
    if (language === "json") {
      const jsonTokens = /("(?:\\.|[^"\\])*"(?:\s*:)?|\b-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?\b|\b(?:true|false|null)\b|[{}\[\],:])/g;
      return code.replace(jsonTokens, (match) => {
        if (match.startsWith("\"")) {
          if (match.endsWith(":")) {
            const key = match.slice(0, -1);
            return `<span class="tok-attr">${escapeHtml(key)}</span>:`;
          }
          return `<span class="tok-string">${escapeHtml(match)}</span>`;
        }
        if (/^(true|false|null)$/.test(match)) return `<span class="tok-builtin">${match}</span>`;
        if (/^-?\d/.test(match)) return `<span class="tok-number">${match}</span>`;
        return `<span class="tok-operator">${escapeHtml(match)}</span>`;
      });
    }

    // 2. HTML / XML / SVG
    if (language === "html" || language === "xml" || language === "svg") {
      const htmlTokens = /(<!--[\s\S]*?-->|<\/?[a-zA-Z0-9\-]+|[\w\-]+(?=\s*=)|"(?:\\.|[^"\\])*"|\x27(?:\\.|[^\x27\\])*\x27|[<>\/=])/g;
      return code.replace(htmlTokens, (match) => {
        if (match.startsWith("<!--")) return `<span class="tok-comment">${escapeHtml(match)}</span>`;
        if (match.startsWith("<")) {
          const isClose = match.startsWith("</");
          const tagName = match.slice(isClose ? 2 : 1);
          return `<span class="tok-operator">&lt;${isClose ? "/" : ""}</span><span class="tok-tag">${escapeHtml(tagName)}</span>`;
        }
        if (match.startsWith("\"") || match.startsWith("\x27")) {
          return `<span class="tok-string">${escapeHtml(match)}</span>`;
        }
        if (/^[a-zA-Z0-9\-_]+$/.test(match)) {
          return `<span class="tok-attr">${escapeHtml(match)}</span>`;
        }
        return `<span class="tok-operator">${escapeHtml(match)}</span>`;
      });
    }

    // 3. CSS / SCSS
    if (language === "css" || language === "scss") {
      const cssTokens = /(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|\x27(?:\\.|[^\x27\\])*\x27|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?\b|@[\w\-]+|!important|[\w\-]+(?=\s*:)|[:;{}()])/g;
      return code.replace(cssTokens, (match) => {
        if (match.startsWith("/*")) return `<span class="tok-comment">${escapeHtml(match)}</span>`;
        if (match.startsWith("\"") || match.startsWith("\x27")) return `<span class="tok-string">${escapeHtml(match)}</span>`;
        if (match.startsWith("#") && /^#[0-9a-fA-F]{3,8}$/.test(match)) return `<span class="tok-number">${escapeHtml(match)}</span>`;
        if (/^\d/.test(match)) return `<span class="tok-number">${escapeHtml(match)}</span>`;
        if (match.startsWith("@") || match === "!important") return `<span class="tok-keyword">${escapeHtml(match)}</span>`;
        if (/^[a-zA-Z0-9\-_]+$/.test(match)) return `<span class="tok-attr">${escapeHtml(match)}</span>`;
        return `<span class="tok-operator">${escapeHtml(match)}</span>`;
      });
    }

    // 4. Bahasa Pemrograman Umum (Python, JS, TS, Bash, PHP, Java, C++, Go, Rust, SQL, dll)
    const KEYWORDS = new Set([
      "if", "else", "elif", "for", "while", "do", "break", "continue", "return", "switch", "case", "default",
      "try", "catch", "finally", "throw", "throws", "class", "new", "import", "export", "from", "as", "async",
      "await", "yield", "function", "def", "const", "let", "var", "with", "lambda", "pass", "raise", "except",
      "in", "is", "not", "and", "or", "global", "nonlocal", "del", "assert", "typedef", "struct", "enum",
      "public", "private", "protected", "static", "final", "void", "interface", "extends", "implements", "package",
      "namespace", "using", "fn", "mut", "pub", "impl", "trait", "match", "defer", "go", "chan",
      "select", "from", "where", "insert", "into", "update", "delete", "create", "table", "drop", "alter",
      "join", "left", "right", "inner", "outer", "group", "by", "order", "having", "limit", "offset", "values",
      "sudo", "apt", "npm", "node", "git", "echo", "cd", "ls", "curl", "wget", "chmod", "pm2", "pip", "pip3", "python", "python3"
    ]);

    const BUILTINS = new Set([
      "true", "false", "null", "undefined", "none", "self", "this", "super", "print", "println", "console", "len",
      "range", "str", "int", "float", "list", "dict", "set", "tuple", "bool", "type", "open", "sum", "min", "max",
      "window", "document", "process", "math", "json", "promise", "array", "object", "string", "number", "boolean",
      "date", "regexp", "error", "map", "fetch", "require", "printf", "nil", "nan", "infinity"
    ]);

    const generalTokens = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(?:\/\/|#)[^\n]*|"""[\s\S]*?"""|\x27\x27\x27[\s\S]*?\x27\x27\x27|[frbFRB]?"(?:\\.|[^"\\])*"|[frbFRB]?\x27(?:\\.|[^\x27\\])*\x27|`[\s\S]*?`|\$[a-zA-Z_]\w*|\$\{[^}]+\}|@[a-zA-Z_]\w*(?:\.[a-zA-Z_]\w*)*|\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()|[a-zA-Z_$][a-zA-Z0-9_$]*|[+\-*\/%=<>!&|^~:;,.()\[\]{}]+|\s+)/g;

    return code.replace(generalTokens, (token) => {
      if (!token) return "";

      if (/^\s+$/.test(token)) return token;

      if (token.startsWith("#") || token.startsWith("//") || token.startsWith("/*") || token.startsWith("<!--")) {
        return `<span class="tok-comment">${escapeHtml(token)}</span>`;
      }

      if (token.startsWith("@")) return `<span class="tok-decorator">${escapeHtml(token)}</span>`;
      if (token.startsWith("$")) return `<span class="tok-variable">${escapeHtml(token)}</span>`;

      if (token.startsWith("\"") || token.startsWith("\x27") || token.startsWith("`") ||
          /^[frbFRB]["\x27]/.test(token) || token.startsWith("\"\"\"") || token.startsWith("\x27\x27\x27")) {
        return `<span class="tok-string">${escapeHtml(token)}</span>`;
      }

      if (/^\d/.test(token) || /^0x[0-9a-fA-F]+/i.test(token)) {
        return `<span class="tok-number">${escapeHtml(token)}</span>`;
      }

      if (/^[a-zA-Z_$]/.test(token)) {
        const lower = token.toLowerCase();

        if (KEYWORDS.has(lower)) {
          return `<span class="tok-keyword">${token}</span>`;
        }

        if (BUILTINS.has(lower)) {
          return `<span class="tok-builtin">${token}</span>`;
        }

        if (/^[A-Z][a-zA-Z0-9_]*$/.test(token) && token !== token.toUpperCase()) {
          return `<span class="tok-type">${token}</span>`;
        }

        return `<span class="tok-ident">${token}</span>`;
      }

      return `<span class="tok-operator">${escapeHtml(token)}</span>`;
    });
  }

  // Helper: Render LaTeX math using KaTeX with rich HTML fallback
  function renderMath(expr, isDisplay) {
    if (!expr || !expr.trim()) return "";
    const cleanExpr = expr.trim();

    // 1. Coba gunakan KaTeX jika tersedia di window
    if (typeof window !== "undefined" && window.katex && typeof window.katex.renderToString === "function") {
      try {
        const katexHtml = window.katex.renderToString(cleanExpr, {
          displayMode: !!isDisplay,
          throwOnError: false,
          output: "htmlAndMathml"
        });
        if (isDisplay) {
          return `<div class="ai-math-display">${katexHtml}</div>`;
        }
        return `<span class="ai-math-inline">${katexHtml}</span>`;
      } catch (err) {
        console.warn("KaTeX render error:", err);
      }
    }

    // 2. Fallback rendering bila offline atau KaTeX belum terpasang
    return renderMathFallback(cleanExpr, isDisplay);
  }

  function renderMathFallback(expr, isDisplay) {
    let s = expr;

    // Matriks: \begin{pmatrix} a & b \\ c & d \end{pmatrix} atau bmatrix / matrix / vmatrix
    s = s.replace(/\\begin\{(?:pmatrix|bmatrix|matrix|vmatrix)\}([\s\S]*?)\\end\{(?:pmatrix|bmatrix|matrix|vmatrix)\}/g, function(_, body) {
      const rows = body.trim().split(/\\\\|\n/).map(function(r) { return r.trim(); }).filter(Boolean);
      const trs = rows.map(function(rowStr) {
        const cells = rowStr.split("&").map(function(cell) {
          return '<td class="math-matrix-cell">' + renderMathFallback(cell.trim(), false) + '</td>';
        }).join("");
        return '<tr>' + cells + '</tr>';
      }).join("");

      return '<span class="math-matrix"><span class="math-bracket bracket-left">[</span><table class="math-matrix-table">' + trs + '</table><span class="math-bracket bracket-right">]</span></span>';
    });

    // Pecahan: \frac{a}{b}
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="math-frac"><span class="math-num">$1</span><span class="math-den">$2</span></span>');

    // Akar kuadrat: \sqrt{x} atau \sqrt[n]{x}
    s = s.replace(/\\sqrt\[([^\]]+)\]\{([^{}]+)\}/g, '<span class="math-sqrt"><sup>$1</sup>&radic;<span class="math-radicand">$2</span></span>');
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, '<span class="math-sqrt">&radic;<span class="math-radicand">$1</span></span>');

    // Pangkat (Superscript): x^{2} atau x^2
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
    s = s.replace(/\^([a-zA-Z0-9+\-]+)/g, '<sup>$1</sup>');

    // Indeks bawah (Subscript): x_{1} atau x_1
    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
    s = s.replace(/_([a-zA-Z0-9+\-]+)/g, '<sub>$1</sub>');

    // Simbol matematika, fisika, dan operator umum
    s = s.replace(/\\times/g, '&times;');
    s = s.replace(/\\div/g, '&divide;');
    s = s.replace(/\\pm/g, '&plusmn;');
    s = s.replace(/\\mp/g, '&#8723;');
    s = s.replace(/\\cdot/g, '&sdot;');
    s = s.replace(/\\neq/g, '&ne;');
    s = s.replace(/\\approx/g, '&asymp;');
    s = s.replace(/\\leq/g, '&le;');
    s = s.replace(/\\geq/g, '&ge;');
    s = s.replace(/\\ll/g, '&Lt;');
    s = s.replace(/\\gg/g, '&Gt;');
    s = s.replace(/\\infty/g, '&infin;');
    s = s.replace(/\\int/g, '&int;');
    s = s.replace(/\\sum/g, '&sum;');
    s = s.replace(/\\prod/g, '&prod;');
    s = s.replace(/\\partial/g, '&part;');
    s = s.replace(/\\nabla/g, '&nabla;');
    s = s.replace(/\\Delta/g, '&Delta;');
    s = s.replace(/\\theta/g, '&theta;');
    s = s.replace(/\\omega/g, '&omega;');
    s = s.replace(/\\lambda/g, '&lambda;');
    s = s.replace(/\\alpha/g, '&alpha;');
    s = s.replace(/\\beta/g, '&beta;');
    s = s.replace(/\\gamma/g, '&gamma;');
    s = s.replace(/\\pi/g, '&pi;');
    s = s.replace(/\\sigma/g, '&sigma;');
    s = s.replace(/\\mu/g, '&mu;');
    s = s.replace(/\\rho/g, '&rho;');
    s = s.replace(/\\tau/g, '&tau;');
    s = s.replace(/\\phi/g, '&phi;');
    s = s.replace(/\\rightarrow|\\to/g, '&rarr;');
    s = s.replace(/\\leftarrow/g, '&larr;');
    s = s.replace(/\\det/g, 'det');
    s = s.replace(/\\text\{([^{}]+)\}/g, '$1');
    s = s.replace(/\\mathbf\{([^{}]+)\}/g, '<strong>$1</strong>');
    s = s.replace(/\\left[\[\(\{\|]/g, '');
    s = s.replace(/\\right[\]\)\}\|]/g, '');

    if (isDisplay) {
      return '<div class="ai-math-display math-fallback">' + s + '</div>';
    }
    return '<span class="ai-math-inline math-fallback">' + s + '</span>';
  }

  // Format response helper: parses code blocks, math formulas (KaTeX/LaTeX), inline code, bold, lists, and headings
  function formatAiResponse(raw) {
    if (!raw) return "";

    // 1. Pre-process: Ubah baris-baris kode yang dibungkus tanda bintang (*) menjadi blok kode standar
    let processed = raw;
    const linesRaw = processed.split("\n");
    let inAsteriskCode = false;
    let accumulatedCode = [];
    let reconstructedLines = [];

    const isCodeLine = (str) => {
      const s = str.trim();
      return /^(const\s|let\s|var\s|function\s|async\s|import\s|export\s|class\s|def\s|if\s*\(|for\s*\(|while\s*\(|try\s*\{|catch\s*\(|return\s|console\.|echo\s|print\(|SELECT\s|<[a-zA-Z]|\{|\}|process\.)/i.test(s) ||
             /(\(\)\s*\{|=>\s*\{|;\s*$|\[\]|\{\})/i.test(s);
    };

    for (let i = 0; i < linesRaw.length; i++) {
      const line = linesRaw[i];
      const match = line.match(/^\s*\*([^*]+)\*\s*$/);
      if (match && isCodeLine(match[1])) {
        if (!inAsteriskCode) {
          inAsteriskCode = true;
          accumulatedCode = [match[1]];
        } else {
          accumulatedCode.push(match[1]);
        }
      } else if (inAsteriskCode) {
        if (match && (/[\{\}\;\)\(]/.test(match[1]) || isCodeLine(match[1]))) {
          accumulatedCode.push(match[1]);
        } else if (line.trim() === "" && i + 1 < linesRaw.length && /^\s*\*([^*]+)\*\s*$/.test(linesRaw[i + 1])) {
          accumulatedCode.push("");
        } else {
          reconstructedLines.push("```javascript\n" + accumulatedCode.join("\n") + "\n```");
          inAsteriskCode = false;
          accumulatedCode = [];
          reconstructedLines.push(line);
        }
      } else {
        reconstructedLines.push(line);
      }
    }
    if (inAsteriskCode && accumulatedCode.length > 0) {
      reconstructedLines.push("```javascript\n" + accumulatedCode.join("\n") + "\n```");
    }
    processed = reconstructedLines.join("\n");

    // 2. Ekstrak semua blok kode (```lang ... ```) dan simpan ke placeholder khusus
    const codeBlocks = [];
    processed = processed.replace(/```([a-zA-Z0-9_\-\+\#]*)?\n?([\s\S]*?)```/g, (match, lang, code) => {
      const language = (lang || "code").toLowerCase();
      const trimmedCode = code.replace(/^\n+|\n+$/g, "");
      const safeCode = encodeURIComponent(trimmedCode);
      const highlightedHtml = syntaxHighlightCode(trimmedCode, language);

      const blockHtml = `
<div class="ai-code-block-wrapper">
  <div class="ai-code-header">
    <div class="ai-code-header-left">
      <div class="ai-code-dots">
        <span class="code-dot dot-red"></span>
        <span class="code-dot dot-yellow"></span>
        <span class="code-dot dot-green"></span>
      </div>
      <span class="ai-code-lang">${language}</span>
    </div>
    <button class="ai-code-copy-btn" onclick="navigator.clipboard.writeText(decodeURIComponent('${safeCode}')).then(()=>{ this.classList.add('copied'); this.innerHTML='<span>Tersalin!</span>'; setTimeout(()=>{ this.classList.remove('copied'); this.innerHTML='<span>Salin Kode</span>'; }, 2000); });">
      
      <span>Salin Kode</span>
    </button>
  </div>
  <pre class="ai-code-pre"><code class="ai-code-content language-${language}">${highlightedHtml}</code></pre>
</div>`;

      const placeholder = `%%%CODE_BLOCK_${codeBlocks.length}%%%`;
      codeBlocks.push(blockHtml);
      return `\n\n${placeholder}\n\n`;
    });

    // 3. Konversi matriks ASCII bila model mengirimkan pola baris matriks garis vertikal:
    // Contoh:
    // | a  b |
    // | c  d |
    processed = processed.replace(/(?:^[ \t]*\|[ \t]*[a-zA-Z0-9\+\-\/\*.,_]+(?:[ \t]+[a-zA-Z0-9\+\-\/\*.,_]+)+[ \t]*\|[ \t]*(?:\r?\n|$)){2,}/gm, (match) => {
      if (match.includes("---")) return match;
      const rows = match.trim().split(/\r?\n/).map(l => {
        const inner = l.trim().replace(/^\||\|$/g, '').trim();
        return inner.split(/\s+/).join(' & ');
      });
      return `\n\n$$\\begin{pmatrix} ${rows.join(' \\\\ ')} \\end{pmatrix}$$\n\n`;
    });

    // 4. Ekstrak Display Math: $$ ... $$ dan \[ ... \]
    const mathDisplayBlocks = [];
    processed = processed.replace(/\$\$([\s\S]*?)\$\$/g, (match, expr) => {
      const rendered = renderMath(expr, true);
      const placeholder = `%%%MATH_DISPLAY_${mathDisplayBlocks.length}%%%`;
      mathDisplayBlocks.push(rendered);
      return `\n\n${placeholder}\n\n`;
    });
    processed = processed.replace(/\\\[([\s\S]*?)\\\]/g, (match, expr) => {
      const rendered = renderMath(expr, true);
      const placeholder = `%%%MATH_DISPLAY_${mathDisplayBlocks.length}%%%`;
      mathDisplayBlocks.push(rendered);
      return `\n\n${placeholder}\n\n`;
    });

    // 5. Ekstrak Inline Math: \( ... \) dan $ ... $
    const mathInlineBlocks = [];
    processed = processed.replace(/\\\(([\s\S]*?)\\\)/g, (match, expr) => {
      const rendered = renderMath(expr, false);
      const placeholder = `%%%MATH_INLINE_${mathInlineBlocks.length}%%%`;
      mathInlineBlocks.push(rendered);
      return placeholder;
    });
    processed = processed.replace(/(^|[^\$])\$([^\$\n]+?)\$(?!\$)/g, (match, prefix, expr) => {
      const trimmed = expr.trim();
      if (!trimmed) return match;
      const rendered = renderMath(trimmed, false);
      const placeholder = `%%%MATH_INLINE_${mathInlineBlocks.length}%%%`;
      mathInlineBlocks.push(rendered);
      return prefix + placeholder;
    });

    // 6. Escape HTML pada teks di luar blok kode dan math
    let escaped = processed
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Inline code `...`
    escaped = escaped.replace(/`([^`\n]+)`/g, '<code class="ai-inline-code">$1</code>');

    // Headings
    escaped = escaped.replace(/^###\s+(.+)$/gm, '<h4 class="ai-heading">$1</h4>');
    escaped = escaped.replace(/^##\s+(.+)$/gm, '<h3 class="ai-heading">$1</h3>');
    escaped = escaped.replace(/^#\s+(.+)$/gm, '<h3 class="ai-heading">$1</h3>');

    // Bold Markdown **text**
    escaped = escaped.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");

    // Bold WhatsApp *text*
    escaped = escaped.replace(/(^|[^\*a-zA-Z0-9_])\*([^\*\n]+)\*([^\*a-zA-Z0-9_]|$)/g, "$1<strong>$2</strong>$3");

    // Italic _text_
    escaped = escaped.replace(/(^|[^_a-zA-Z0-9])_([^_\n]+)_([^_a-zA-Z0-9]|$)/g, "$1<em>$2</em>$3");

    // 7. Pisahkan paragraf dan daftar (list)
    const blocks = escaped.split(/\n\s*\n/);
    const htmlBlocks = [];

    for (let block of blocks) {
      const trimmed = block.trim();
      if (!trimmed) continue;

      if (/^%%%CODE_BLOCK_\d+%%%$/.test(trimmed)) {
        htmlBlocks.push(trimmed);
        continue;
      }

      if (/^%%%MATH_DISPLAY_\d+%%%$/.test(trimmed)) {
        htmlBlocks.push(trimmed);
        continue;
      }

      const lines = trimmed.split("\n");
      const isList = lines.every(l => /^([-*•]|\d+\.)\s+/.test(l.trim()) || l.trim() === "");

      if (isList) {
        const isNumbered = /^\d+\./.test(lines[0].trim());
        const tag = isNumbered ? "ol" : "ul";
        const items = lines
          .map(l => l.trim())
          .filter(l => l)
          .map(l => `<li>${l.replace(/^([-*•]|\d+\.)\s+/, "")}</li>`)
          .join("");
        htmlBlocks.push(`<${tag}>${items}</${tag}>`);
      } else if (trimmed.startsWith("<h3") || trimmed.startsWith("<h4")) {
        htmlBlocks.push(trimmed);
      } else {
        const pContent = trimmed.replace(/\n/g, "<br>");
        htmlBlocks.push(`<p>${pContent}</p>`);
      }
    }

    let finalHtml = htmlBlocks.join("\n");

    // 8. Kembalikan placeholder Math Display
    for (let i = 0; i < mathDisplayBlocks.length; i++) {
      finalHtml = finalHtml.replace(`%%%MATH_DISPLAY_${i}%%%`, mathDisplayBlocks[i]);
    }

    // 9. Kembalikan placeholder Math Inline
    for (let i = 0; i < mathInlineBlocks.length; i++) {
      finalHtml = finalHtml.replace(`%%%MATH_INLINE_${i}%%%`, mathInlineBlocks[i]);
    }

    // 10. Kembalikan placeholder Code Blocks
    for (let i = 0; i < codeBlocks.length; i++) {
      finalHtml = finalHtml.replace(`%%%CODE_BLOCK_${i}%%%`, codeBlocks[i]);
    }

    return finalHtml;
  }

  // Generate contextual follow-up prompt chips (matching reference screenshot)
  function generateFollowUps(promptText, media) {
    if (media) {
      if (media.isImage) {
        return [
          "Jelaskan langkah demi langkah pengerjaan di atas",
          "Bagaimana rumus atau konsep dasar yang digunakan?",
          "Berikan contoh variasi soal sejenis lainnya"
        ];
      } else {
        return [
          "Rangkum intisari dokumen ini dalam 3 poin",
          "Ekstrak data dan temuan penting dari dokumen ini",
          "Apa kesimpulan dan rekomendasi dari dokumen ini?"
        ];
      }
    }
    const p = (promptText || "").toLowerCase();
    if (p.includes("koding") || p.includes("javascript") || p.includes("code") || p.includes("fungsi") || p.includes("python")) {
      return [
        "Berikan contoh implementasi kode lengkap dengan error handling",
        "Jelaskan baris per baris cara kerja kodingan di atas",
        "Bagaimana cara mengoptimalkan performa kodingan ini?"
      ];
    } else if (p.includes("konten") || p.includes("tiktok") || p.includes("ide") || p.includes("strategi")) {
      return [
        "Buatkan naskah/script singkat untuk durasi 30 detik",
        "Saran hook pembuka yang bikin audiens penasaran",
        "Bagaimana jadwal posting terbaik untuk topik ini?"
      ];
    } else if (p.includes("rangkum") || p.includes("bedanya") || p.includes("jelaskan") || p.includes("sains")) {
      return [
        "Jelaskan lebih detail dengan analogi kehidupan sehari-hari",
        "Berikan studi kasus nyata dari topik ini",
        "Rangkum dalam bentuk 3 poin utama saja"
      ];
    }
    return [
      "Jelaskan lebih mendalam poin di atas",
      "Berikan contoh konkret di dunia nyata",
      "Apa kelebihan dan kekurangannya?"
    ];
  }

  function bindBubbleActionEvents(aiWrapper, rawAnswer, prompt, mediaToSend, engineName) {
    const copyBtn = aiWrapper.querySelector(".btn-copy-answer");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(rawAnswer);
        const label = copyBtn.querySelector("span");
        if (label) label.textContent = "Tersalin!";
        setTimeout(() => { if (label) label.textContent = "Salin"; }, 2000);
      });
    }

    const regenBtn = aiWrapper.querySelector(".btn-regenerate");
    if (regenBtn) {
      regenBtn.addEventListener("click", () => {
        if (prompt) handleSendPrompt(prompt, mediaToSend);
      });
    }

    const likeBtn = aiWrapper.querySelector(".btn-like");
    if (likeBtn) {
      likeBtn.addEventListener("click", () => {
        likeBtn.style.color = "var(--primary)";
        likeBtn.style.borderColor = "var(--primary)";
      });
    }

    const speakBtn = aiWrapper.querySelector(".btn-speak-answer");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => {
        if (window.speechSynthesis && window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          speakBtn.classList.remove("speaking");
          const lbl = speakBtn.querySelector("span");
          if (lbl) lbl.textContent = "Dengarkan";
          return;
        }

        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
          const textToSpeak = (rawAnswer || "")
            .replace(/```[\s\S]*?```/g, "Kode program.")
            .replace(/\$\$[\s\S]*?\$\$/g, "Rumus matematika.")
            .replace(/[*_#`~]/g, "")
            .slice(0, 500);

          const utter = new SpeechSynthesisUtterance(textToSpeak);
          utter.lang = "id-ID";
          utter.rate = 1.0;
          speakBtn.classList.add("speaking");
          const lbl = speakBtn.querySelector("span");
          if (lbl) lbl.textContent = "Berhenti";

          utter.onend = () => {
            speakBtn.classList.remove("speaking");
            if (lbl) lbl.textContent = "Dengarkan";
          };
          utter.onerror = () => {
            speakBtn.classList.remove("speaking");
            if (lbl) lbl.textContent = "Dengarkan";
          };
          window.speechSynthesis.speak(utter);
        } else {
          alert("Browser Anda tidak mendukung Web Speech API.");
        }
      });
    }

    const saveBtn = aiWrapper.querySelector(".btn-save-answer");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const content = `# Jawaban ${engineName || "AI"} - HekaTools\n\nTanggal: ${new Date().toLocaleString("id-ID")}\n\n---\n\n${rawAnswer}\n`;
        const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `jawaban_ai_${Date.now()}.md`;
        a.click();
        URL.revokeObjectURL(url);
        const lbl = saveBtn.querySelector("span");
        if (lbl) lbl.textContent = "Tersimpan!";
        setTimeout(() => { if (lbl) lbl.textContent = "Simpan"; }, 2000);
      });
    }

    aiWrapper.querySelectorAll(".ai-followup-item").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.getAttribute("data-question");
        if (q) handleSendPrompt(q);
      });
    });
  }

  async function handleSendPrompt(customPrompt, customMedia) {
    const prompt = (customPrompt !== undefined ? customPrompt : input.value).trim();
    const mediaToSend = customMedia || currentAiMedia;

    if (!prompt && !mediaToSend) return;

    // Reset input dan pratinjau lampiran dari dock
    input.value = "";
    input.style.height = "28px";
    input.placeholder = "Tanyakan apa saja...";
    sendBtn.disabled = true;
    clearAiAttachment();

    // Sembunyikan welcome banner saat sudah mulai chat
    if (welcomeBox) welcomeBox.style.display = "none";

    // 1. Tambahkan Bubble Pesan Pengguna (Murni Bubble Chat Tanpa Foto Profil, dengan Media Lampiran)
    const userWrapper = document.createElement("div");
    userWrapper.className = "chat-msg-wrapper user-wrapper";

    let mediaSnippet = "";
    if (mediaToSend) {
      if (mediaToSend.isImage) {
        mediaSnippet = `
          <div class="user-bubble-media">
            <img class="user-bubble-img" src="${mediaToSend.base64}" alt="${escapeHtml(mediaToSend.name)}">
          </div>
        `;
      } else {
        let icon = (mediaToSend.ext || "DOC").toUpperCase();
        
        mediaSnippet = `
          <div class="user-bubble-doc">
            <span class="user-bubble-doc-icon">${icon}</span>
            <div class="user-bubble-doc-info">
              <span class="user-bubble-doc-name">${escapeHtml(mediaToSend.name)}</span>
              <span class="user-bubble-doc-size">${escapeHtml(mediaToSend.size || "")}</span>
            </div>
          </div>
        `;
      }
    }

    const textSnippet = prompt ? `<div class="user-bubble-text">${escapeHtml(prompt)}</div>` : "";

    userWrapper.innerHTML = `
      <div class="google-chat-bubble user-chat-bubble">
        ${mediaSnippet}
        ${textSnippet}
      </div>
    `;
    messagesList.appendChild(userWrapper);
    scrollToBottom();

    // 2. Tambahkan Indikator Berpikir (Thinking Bubble)
    const thinkingWrapper = document.createElement("div");
    thinkingWrapper.className = "chat-msg-wrapper ai-wrapper";
    thinkingWrapper.id = "activeAiThinking";
    const thinkingText = mediaToSend
      ? (mediaToSend.isImage ? "AI Google sedang memeriksa & menyelesaikan soal/gambar" : "AI Google sedang membaca & menganalisis dokumen")
      : "AI Google sedang berpikir";

    thinkingWrapper.innerHTML = `
      <div class="google-chat-bubble ai-thinking-bubble">
        
        <span>${thinkingText}</span>
        <div class="thinking-dots"><span></span><span></span><span></span></div>
      </div>
    `;
    messagesList.appendChild(thinkingWrapper);
    scrollToBottom();

    const startTime = Date.now();
    const provider = dockModelSelect ? dockModelSelect.value : (modelSelect ? modelSelect.value : "gemini");

    const reqPayload = {
      prompt,
      provider,
      sessionId: getOrCreateSessionId(),
      stream: true,
    };
    if (mediaToSend) {
      reqPayload.media = {
        base64: mediaToSend.base64,
        mimeType: mediaToSend.mimeType,
        name: mediaToSend.name,
        ext: mediaToSend.ext,
      };
    }

    try {
      const res = await fetch("/api/tools/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqPayload),
      });

      const contentType = res.headers.get("content-type") || "";

      // Hapus indikator berpikir
      const thinkingEl = document.getElementById("activeAiThinking");
      if (thinkingEl) thinkingEl.remove();

      let engineName = "AI Google Gemini";
      const activeSel = dockModelSelect || modelSelect;
      if (activeSel && activeSel.selectedOptions?.[0]) {
        engineName = activeSel.selectedOptions[0].textContent.split(" (")[0].trim();
      } else if (provider.startsWith("groq")) {
        engineName = "Groq AI";
      } else if (provider.startsWith("deepseek")) {
        engineName = "DeepSeek AI";
      } else if (provider.startsWith("mistral") || provider.startsWith("codestral")) {
        engineName = "Mistral AI";
      }

      // 3. Tambahkan Bubble Respon AI (Murni Tanpa Foto Profil, Gaya AI Google)
      const aiWrapper = document.createElement("div");
      aiWrapper.className = "chat-msg-wrapper ai-wrapper";

      aiWrapper.innerHTML = `
        <div class="google-chat-bubble ai-chat-bubble">
          <div class="ai-bubble-header">
            <span class="ai-header-tag">${engineName}</span>
            <span class="ai-think-badge">Sedang mengetik...</span>
          </div>
          <div class="ai-bubble-text"><span class="typing-cursor">▌</span></div>
          <div class="ai-bubble-actions" style="display: none;">
            <button class="btn-ai-action btn-copy-answer" title="Salin Jawaban">
              <span>Salin</span>
            </button>
            <button class="btn-ai-action btn-regenerate" title="Buat Ulang">
              <span>Buat Ulang</span>
            </button>
            <button class="btn-ai-action btn-like" title="Bermanfaat">
              <span>Bermanfaat</span>
            </button>
            <button class="btn-ai-action btn-speak-answer" title="Dengarkan Suara (TTS)">
              <span>Dengarkan</span>
            </button>
            <button class="btn-ai-action btn-save-answer" title="Simpan Catatan (.md)">
              <span>Simpan</span>
            </button>
          </div>
          <div class="ai-followup-suggestions" style="display: none;"></div>
        </div>
      `;

      messagesList.appendChild(aiWrapper);
      scrollToBottom();

      const bubbleText = aiWrapper.querySelector(".ai-bubble-text");
      const bubbleActions = aiWrapper.querySelector(".ai-bubble-actions");
      const bubbleFollowups = aiWrapper.querySelector(".ai-followup-suggestions");
      const thinkBadge = aiWrapper.querySelector(".ai-think-badge");

      let finalAnswer = "";

      // 1. KASUS STREAMING SSE
      if (contentType.includes("event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop();

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith("data:")) {
              const jsonStr = trimmed.slice(5).trim();
              if (!jsonStr) continue;
              try {
                const parsed = JSON.parse(jsonStr);
                if (parsed.token) {
                  finalAnswer += parsed.token;
                  bubbleText.innerHTML = formatAiResponse(finalAnswer) + `<span class="typing-cursor">▌</span>`;
                  scrollToBottom();
                } else if (parsed.done) {
                  if (parsed.answer) finalAnswer = parsed.answer;
                }
              } catch (e) {
                // ignore
              }
            }
          }
        }
      } else {
        // 2. KASUS JSON RESPONSE STANDAR
        const data = await res.json();
        if (!data.success) throw new Error(data.error || "Gagal mendapatkan respon dari AI Google");
        finalAnswer = data.answer || "";
      }

      const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(1);
      thinkBadge.textContent = `Telah berpikir dalam ${elapsedSec}s`;
      bubbleText.innerHTML = formatAiResponse(finalAnswer);
      aiWrapper.dataset.rawAnswer = finalAnswer;

      const followUps = generateFollowUps(prompt, mediaToSend);
      if (followUps && followUps.length) {
        bubbleFollowups.innerHTML = followUps
          .map((f) => `<button class="ai-followup-item" data-question="${escapeHtml(f)}">↘ ${escapeHtml(f)}</button>`)
          .join("");
        bubbleFollowups.style.display = "flex";
      }

      bubbleActions.style.display = "flex";
      bindBubbleActionEvents(aiWrapper, finalAnswer, prompt, mediaToSend, engineName);
      saveChatToStorage();
      scrollToBottom();
    } catch (err) {
      const thinkingEl = document.getElementById("activeAiThinking");
      if (thinkingEl) thinkingEl.remove();

      const errorWrapper = document.createElement("div");
      errorWrapper.className = "chat-msg-wrapper ai-wrapper";
      errorWrapper.innerHTML = `
        <div class="google-chat-bubble ai-chat-bubble" style="border-color: var(--rose);">
          <div class="ai-bubble-header">
            <span class="ai-header-tag" style="color: var(--rose);">Terjadi Kendala</span>
          </div>
          <div class="ai-bubble-text" style="color: var(--rose);">${escapeHtml(err.message)}</div>
          <div class="ai-bubble-actions">
            <button class="btn-ai-action btn-retry" style="color: var(--rose); border-color: var(--rose);">
              Coba Lagi
            </button>
          </div>
        </div>
      `;
      const retryBtn = errorWrapper.querySelector(".btn-retry");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => handleSendPrompt(prompt, mediaToSend));
      }
      messagesList.appendChild(errorWrapper);
      scrollToBottom();
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  }

  function scrollToBottom() {
    setTimeout(() => {
      if (chatViewport) chatViewport.scrollTop = chatViewport.scrollHeight;
    }, 50);
  }

  function escapeHtml(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Muat riwayat chat tersimpan saat inisialisasi
  loadChatFromStorage();
}


// ==========================================================================
// 8. Converter Video & Audio Studio (2-Kolom Player)
// ==========================================================================
function initConverterStudio() {
  const fileInput = document.getElementById("convFileInput");
  const processBtn = document.getElementById("btnProcessConv");
  const placeholder = document.getElementById("convPlaceholder");
  const audioPlayer = document.getElementById("convAudioPlayer");
  const downloadBtn = document.getElementById("btnDownloadConv");

  if (!processBtn) return;
  let base64File = null;
  let fileExt = "mp4";

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    fileExt = file.name.split(".").pop().toLowerCase() || "mp4";
    const reader = new FileReader();
    reader.onload = () => {
      base64File = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    if (!base64File) {
      alert("Pilih file video atau audio terlebih dahulu!");
      return;
    }

    const format = document.querySelector('input[name="convFormat"]:checked').value;
    processBtn.textContent = "⏳ Mengonversi Media (FFmpeg)...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: base64File, format, ext: fileExt }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal mengonversi media");

      placeholder.style.display = "none";
      audioPlayer.src = data.mediaBase64;
      audioPlayer.style.display = "block";
      downloadBtn.href = data.mediaBase64;
      downloadBtn.download = data.filename || `converted_${Date.now()}.${format === "vn" ? "ogg" : "mp3"}`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Konversi Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Konversi Media Sekarang`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 9. OCR Scanner Studio (2-Kolom Ekstraksi)
// ==========================================================================
function initOcrStudio() {
  const fileInput = document.getElementById("ocrFileInput");
  const processBtn = document.getElementById("btnProcessOcr");
  const resultText = document.getElementById("ocrResultText");
  const copyBtn = document.getElementById("btnCopyOcr");

  if (!processBtn) return;
  let base64Image = null;

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      base64Image = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    if (!base64Image) {
      alert("Pilih file gambar/foto terlebih dahulu!");
      return;
    }

    processBtn.textContent = "Menganalisis Teks (Tesseract)...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Image }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal membaca teks");

      resultText.value = data.text;
    } catch (err) {
      alert(`OCR Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.search} Ekstrak Teks Sekarang`;
      processBtn.disabled = false;
    }
  });

  copyBtn.addEventListener("click", () => {
    resultText.select();
    navigator.clipboard.writeText(resultText.value);
    const old = copyBtn.textContent;
    copyBtn.textContent = "Teks Berhasil Disalin!";
    setTimeout(() => {
      copyBtn.textContent = old;
    }, 2000);
  });
}

// ==========================================================================
// 10. Cek Tagihan Listrik PLN Studio (2-Kolom Struk)
// ==========================================================================
function initPlnStudio() {
  const checkBtn = document.getElementById("btnCheckPln");
  const nopelInput = document.getElementById("plnNopelInput");
  const placeholder = document.getElementById("plnPlaceholder");
  const table = document.getElementById("plnTable");
  const copyBtn = document.getElementById("btnCopyPln");

  if (!checkBtn) return;

  checkBtn.addEventListener("click", async () => {
    const nopel = nopelInput.value.trim();
    if (!nopel) {
      alert("Masukkan nomor ID pelanggan PLN!");
      return;
    }

    checkBtn.textContent = "⏳ Memeriksa Server PLN...";
    checkBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/pln", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nopel }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal memeriksa tagihan PLN");

      const info = data.data;
      document.getElementById("plnNama").textContent = info.namaPelanggan || "-";
      document.getElementById("plnId").textContent = info.noPelanggan || nopel;
      document.getElementById("plnTarif").textContent = info.tarifDaya || "-";
      document.getElementById("plnPeriode").textContent = info.bulanTahun || "-";
      document.getElementById("plnMeter").textContent = info.standMeter || "-";
      document.getElementById("plnTotal").textContent = info.totalTagihan || "Rp 0";

      placeholder.style.display = "none";
      table.style.display = "table";
      copyBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Pemeriksaan Gagal: ${err.message}`);
    } finally {
      checkBtn.innerHTML = `${BTN_SVGS.search} Periksa Tagihan Sekarang`;
      checkBtn.disabled = false;
    }
  });

  copyBtn.addEventListener("click", () => {
    const info = `Tagihan PLN:\nNama: ${document.getElementById("plnNama").textContent}\nID: ${document.getElementById("plnId").textContent}\nTarif: ${document.getElementById("plnTarif").textContent}\nTotal: ${document.getElementById("plnTotal").textContent}`;
    navigator.clipboard.writeText(info);
    const old = copyBtn.textContent;
    copyBtn.textContent = "Rincian Disalin!";
    setTimeout(() => {
      copyBtn.textContent = old;
    }, 2000);
  });
}

// ==========================================================================
// ==========================================================================
// 11. Converter File Studio (Interactive Visual Pills & Dropzone)
// ==========================================================================
// ==========================================================================
// 11. Converter File Studio (Simple & Clean Dropdowns)
// ==========================================================================
function initPdfStudio() {
  const fromSelect = document.getElementById("convertFromFile");
  const toSelect = document.getElementById("convertToFile");
  const swapBtn = document.getElementById("btnSwapDirection");

  const dropzone = document.getElementById("dropzoneBox");
  const dropzoneTitle = document.getElementById("dropzoneTitle");
  const dropzoneExtBadge = document.getElementById("dropzoneExtBadge");
  const dropzoneIcon = document.getElementById("dropzoneIcon");
  const fileInput = document.getElementById("docFileInput");
  const fileLabel = document.getElementById("docFileLabel");

  const selectedFileCard = document.getElementById("selectedFileCard");
  const selectedFileName = document.getElementById("selectedFileName");
  const selectedFileSize = document.getElementById("selectedFileSize");
  const selectedFileIcon = document.getElementById("selectedFileIcon");
  const removeFileBtn = document.getElementById("btnRemoveFile");

  const processBtn = document.getElementById("btnProcessDoc");

  const idleState = document.getElementById("docIdleState");
  const processingState = document.getElementById("docProcessingState");
  const successCard = document.getElementById("docSuccessCard");

  const resultIcon = document.getElementById("docResultIcon");
  const resultName = document.getElementById("docResultName");
  const resultMeta = document.getElementById("docResultMeta");
  const downloadBtn = document.getElementById("btnDownloadDoc");
  const resetBtn = document.getElementById("btnResetConverter");

  if (!processBtn) return;

  let currentFileBase64 = null;
  let currentFileName = "";

  const formatConfig = {
    pdf: {
      name: "PDF",
      icon: "",
      accept: ".pdf,application/pdf",
      badge: "Menerima berkas: .pdf",
    },
    word: {
      name: "Word",
      icon: "",
      accept: ".docx,.doc,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      badge: "Menerima berkas: .docx, .doc",
    },
    excel: {
      name: "Excel",
      icon: "",
      accept: ".xlsx,.xls,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      badge: "Menerima berkas: .xlsx, .xls",
    },
    pptx: {
      name: "PPTX",
      icon: "",
      accept: ".pptx,.ppt,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation",
      badge: "Menerima berkas: .pptx, .ppt",
    },
    gambar: {
      name: "Gambar",
      icon: "",
      accept: "image/*,.png,.jpg,.jpeg,.webp",
      badge: "Menerima berkas: .png, .jpg, .jpeg, .webp",
    },
  };

  function syncUi() {
    const fromVal = fromSelect.value;
    const toVal = toSelect.value;
    const fromCfg = formatConfig[fromVal] || formatConfig.word;
    const toCfg = formatConfig[toVal] || formatConfig.pdf;

    if (fileLabel) fileLabel.textContent = `Unggah Berkas ${fromCfg.name} :`;
    if (dropzoneTitle) dropzoneTitle.innerHTML = `Tarik file ${fromCfg.name} ke sini atau <span class="dropzone-browse-link">klik untuk memilih</span>`;
    if (dropzoneExtBadge) dropzoneExtBadge.textContent = fromCfg.badge;
    if (dropzoneIcon) dropzoneIcon.textContent = fromCfg.icon;
    if (fileInput) fileInput.accept = fromCfg.accept;

    if (processBtn && !processBtn.disabled) {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Mulai Konversi (${fromCfg.name} ke ${toCfg.name})`;
    }

    if (selectedFileIcon) selectedFileIcon.textContent = fromCfg.icon;
  }

  fromSelect.addEventListener("change", () => {
    if (fromSelect.value === toSelect.value) {
      toSelect.value = fromSelect.value === "pdf" ? "word" : "pdf";
    }
    syncUi();
  });

  toSelect.addEventListener("change", () => {
    if (toSelect.value === fromSelect.value) {
      fromSelect.value = toSelect.value === "pdf" ? "word" : "pdf";
    }
    syncUi();
  });

  if (swapBtn) {
    swapBtn.addEventListener("click", () => {
      const temp = fromSelect.value;
      fromSelect.value = toSelect.value;
      toSelect.value = temp;
      syncUi();
    });
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener("click", () => fileInput.click());

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });

    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFileSelect(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFileSelect(e.target.files[0]);
      }
    });
  }

  function handleFileSelect(file) {
    currentFileName = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      currentFileBase64 = reader.result;
    };
    reader.readAsDataURL(file);

    dropzone.style.display = "none";
    selectedFileCard.style.display = "flex";
    selectedFileName.textContent = file.name;
    selectedFileSize.textContent = (file.size > 1024 * 1024)
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(1)} KB`;

    const fromCfg = formatConfig[fromSelect.value] || formatConfig.word;
    selectedFileIcon.textContent = fromCfg.icon;
  }

  if (removeFileBtn) {
    removeFileBtn.addEventListener("click", () => {
      currentFileBase64 = null;
      currentFileName = "";
      fileInput.value = "";
      selectedFileCard.style.display = "none";
      dropzone.style.display = "block";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      currentFileBase64 = null;
      currentFileName = "";
      fileInput.value = "";
      selectedFileCard.style.display = "none";
      dropzone.style.display = "block";

      successCard.style.display = "none";
      processingState.style.display = "none";
      idleState.style.display = "block";
      syncUi();
    });
  }

  processBtn.addEventListener("click", async () => {
    if (!currentFileBase64 || !currentFileName) {
      alert("Silakan pilih berkas terlebih dahulu!");
      return;
    }

    const fromType = fromSelect.value;
    const toType = toSelect.value;

    if (fromType === toType) {
      alert("Format asal ('Dari file') dan format tujuan ('Ke file') tidak boleh sama!");
      return;
    }

    const fromCfg = formatConfig[fromType] || formatConfig.word;
    const toCfg = formatConfig[toType] || formatConfig.pdf;

    idleState.style.display = "none";
    successCard.style.display = "none";
    processingState.style.display = "block";

    processBtn.textContent = `⏳ Mengonversi ${fromCfg.name} ke ${toCfg.name}...`;
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/docconvert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          file: currentFileBase64,
          filename: currentFileName,
          fromType,
          toType,
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal mengonversi file");

      setTimeout(() => {
        processingState.style.display = "none";
        successCard.style.display = "block";

        const ext = (data.format || toType).toLowerCase();
        let icon = ext.toUpperCase();

        resultIcon.textContent = icon;
        resultName.textContent = data.filename || `hasil_konversi.${ext}`;
        resultMeta.textContent = `Format: ${ext.toUpperCase()} | Ukuran: ${(data.size / 1024).toFixed(1)} KB`;

        downloadBtn.href = data.fileBase64;
        downloadBtn.download = data.filename || `dokumen_konversi.${ext}`;
      }, 300);

    } catch (err) {
      processingState.style.display = "none";
      idleState.style.display = "block";
      alert(`Konversi Gagal: ${err.message}`);
    } finally {
      processBtn.disabled = false;
      syncUi();
    }
  });

  syncUi();
}

// ==========================================================================
// 12. Brat Video Studio (MP4 Animasi)
// ==========================================================================
function initBratVideoStudio() {
  const textInput = document.getElementById("bratVidTextInput");
  const chipsContainer = document.getElementById("bratVidColorChips");
  const processBtn = document.getElementById("btnProcessBratVid");
  const placeholder = document.getElementById("bratVidPlaceholder");
  const player = document.getElementById("bratVidPlayer");
  const downloadBtn = document.getElementById("btnDownloadBratVid");

  if (!processBtn) return;

  let currentVidColor = "#FFFFFF";

  if (chipsContainer) {
    chipsContainer.innerHTML = "";
    Object.entries(BRAT_COLORS).forEach(([name, hex]) => {
      const chip = document.createElement("div");
      chip.className = `color-chip ${hex === "#FFFFFF" ? "active" : ""}`;
      chip.style.backgroundColor = hex;
      chip.title = name;
      chip.onclick = () => {
        document.querySelectorAll("#bratVidColorChips .color-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        currentVidColor = hex;
      };
      chipsContainer.appendChild(chip);
    });
  }

  processBtn.addEventListener("click", async () => {
    const text = textInput.value.trim();
    if (!text) {
      alert("Masukkan teks untuk video Brat!");
      return;
    }

    processBtn.textContent = "⏳ Merender Video Animasi MP4 (Local FFmpeg)...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/bratvid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, color: currentVidColor }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal membuat video Brat");

      const videoSrc = data.videoBase64 || data.mediaBase64;
      placeholder.style.display = "none";
      player.src = videoSrc;
      player.style.display = "block";
      player.load();

      downloadBtn.href = videoSrc;
      downloadBtn.download = `brat_video_${Date.now()}.mp4`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Buat Video Brat (MP4)`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 13. Quote Chat Maker (QC Studio)
// ==========================================================================
function initQuoteChatStudio() {
  const nameInput = document.getElementById("qcNameInput");
  const textInput = document.getElementById("qcTextInput");
  const avatarInput = document.getElementById("qcAvatarInput");
  const processBtn = document.getElementById("btnProcessQc");
  const placeholder = document.getElementById("qcPlaceholder");
  const resultImg = document.getElementById("qcResultImg");
  const downloadBtn = document.getElementById("btnDownloadQc");

  if (!processBtn) return;

  let avatarBase64 = null;
  avatarInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      avatarBase64 = null;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      avatarBase64 = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    const text = textInput.value.trim();
    const name = nameInput.value.trim() || "Novemas Heka";
    if (!text) {
      alert("Masukkan teks quote terlebih dahulu!");
      return;
    }

    processBtn.textContent = "⏳ Membuat Gelembung Chat...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/qc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, text, avatarBase64 }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal membuat Quote Chat");

      const imgSrc = data.imageBase64 || data.image;
      placeholder.style.display = "none";
      resultImg.src = imgSrc;
      resultImg.style.display = "block";

      downloadBtn.href = imgSrc;
      downloadBtn.download = `qc_${Date.now()}.png`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Buat Quote Chat`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 14. Penjernih Foto AI (HDR & Upscale)
// ==========================================================================
function initHdrStudio() {
  const fileInput = document.getElementById("hdrFileInput");
  const processBtn = document.getElementById("btnProcessHdr");
  const placeholder = document.getElementById("hdrPlaceholder");
  const resultImg = document.getElementById("hdrResultImg");
  const downloadBtn = document.getElementById("btnDownloadHdr");

  if (!processBtn) return;

  let imageBase64 = null;
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      imageBase64 = null;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      imageBase64 = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    if (!imageBase64) {
      alert("Pilih foto yang ingin dijernihkan terlebih dahulu!");
      return;
    }

    const scaleRadio = document.querySelector('input[name="hdrScale"]:checked');
    const scale = scaleRadio ? parseInt(scaleRadio.value) : 2;

    processBtn.textContent = "⏳ Memproses Real-ESRGAN AI (Meningkatkan Resolusi)...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/hdr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, scale }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal menjernihkan foto");

      const imgSrc = data.imageBase64 || data.image;
      placeholder.style.display = "none";
      resultImg.src = imgSrc;
      resultImg.style.display = "block";

      downloadBtn.href = imgSrc;
      downloadBtn.download = `hdr_${scale}x_${Date.now()}.png`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.sparkle} Tingkatkan Resolusi Foto`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 15. Pewarna Foto Jadul (Recolor AI)
// ==========================================================================
function initRecolorStudio() {
  const fileInput = document.getElementById("recolorFileInput");
  const processBtn = document.getElementById("btnProcessRecolor");
  const placeholder = document.getElementById("recolorPlaceholder");
  const resultImg = document.getElementById("recolorResultImg");
  const downloadBtn = document.getElementById("btnDownloadRecolor");

  if (!processBtn) return;

  let imageBase64 = null;
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      imageBase64 = null;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      imageBase64 = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    if (!imageBase64) {
      alert("Pilih foto hitam-putih terlebih dahulu!");
      return;
    }

    processBtn.textContent = "⏳ Menganalisis & Memberi Warna Alami...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/recolor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64 }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal mewarnai foto");

      const imgSrc = data.imageBase64 || data.image;
      placeholder.style.display = "none";
      resultImg.src = imgSrc;
      resultImg.style.display = "block";

      downloadBtn.href = imgSrc;
      downloadBtn.download = `recolored_${Date.now()}.png`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.sparkle} Beri Warna Gambar Sekarang`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 16. WhatsApp Sticker Maker (SWM Studio)
// ==========================================================================
function initStickerMakerStudio() {
  const fileInput = document.getElementById("smFileInput");
  const packInput = document.getElementById("smPackInput");
  const authorInput = document.getElementById("smAuthorInput");
  const processBtn = document.getElementById("btnProcessSticker");
  const placeholder = document.getElementById("stickerPlaceholder");
  const resultImg = document.getElementById("stickerResultImg");
  const downloadBtn = document.getElementById("btnDownloadSticker");

  if (!processBtn) return;

  let imageBase64 = null;
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      imageBase64 = null;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      imageBase64 = reader.result;
    };
    reader.readAsDataURL(file);
  });

  processBtn.addEventListener("click", async () => {
    if (!imageBase64) {
      alert("Pilih gambar atau foto untuk stiker!");
      return;
    }

    const pack = packInput.value.trim() || "HekaTools Web";
    const author = authorInput.value.trim() || "Novemas Heka";

    processBtn.textContent = "⏳ Mengonversi ke Format WebP Resmi...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/sticker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, pack, author }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal membuat stiker");

      const stickerSrc = data.stickerBase64 || data.image || data.mediaBase64;
      placeholder.style.display = "none";
      resultImg.src = stickerSrc;
      resultImg.style.display = "block";

      downloadBtn.href = stickerSrc;
      downloadBtn.download = `sticker_${Date.now()}.webp`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Buat Stiker WebP Sekarang`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 17. AI Image Generator Studio (Text-to-Image via FLUX)
// ==========================================================================
function initImageGenStudio() {
  const promptInput = document.getElementById("imgGenPrompt");
  const styleSelect = document.getElementById("imgGenStyle");
  const ratioSelect = document.getElementById("imgGenRatio");
  const processBtn = document.getElementById("btnGenerateImage");
  const placeholder = document.getElementById("imgGenPlaceholder");
  const resultImg = document.getElementById("imgGenResultImg");
  const downloadBtn = document.getElementById("btnDownloadImgGen");

  if (!processBtn) return;

  processBtn.addEventListener("click", async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
      alert("Masukkan deskripsi gambar yang ingin dibuat!");
      return;
    }

    const style = styleSelect.value;
    const ratioParts = ratioSelect.value.split("x");
    const width = parseInt(ratioParts[0], 10) || 1024;
    const height = parseInt(ratioParts[1], 10) || 1024;

    processBtn.textContent = "AI Sedang Melukis Gambar (FLUX)...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/imagegen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style, width, height }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal generate gambar AI");

      placeholder.style.display = "none";
      resultImg.src = data.imageBase64;
      resultImg.style.display = "block";

      downloadBtn.href = data.imageBase64;
      downloadBtn.download = `hekatools_ai_image_${Date.now()}.jpg`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.sparkle} Generate Gambar AI Sekarang`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 18. QR Code Studio (Generator & Scanner)
// ==========================================================================
function initQrStudio() {
  const tabGen = document.getElementById("tabQrGen");
  const tabScan = document.getElementById("tabQrScan");
  const genPanel = document.getElementById("qrGenPanel");
  const scanPanel = document.getElementById("qrScanPanel");

  if (tabGen && tabScan && genPanel && scanPanel) {
    tabGen.addEventListener("click", () => {
      tabGen.classList.add("active");
      tabScan.classList.remove("active");
      genPanel.style.display = "grid";
      scanPanel.style.display = "none";
    });

    tabScan.addEventListener("click", () => {
      tabScan.classList.add("active");
      tabGen.classList.remove("active");
      scanPanel.style.display = "grid";
      genPanel.style.display = "none";
    });
  }

  // QR Generator
  const typeSelect = document.getElementById("qrTypeSelect");
  const contentInput = document.getElementById("qrContentInput");
  const inputLabel = document.getElementById("qrInputLabel");
  const colorInput = document.getElementById("qrColorInput");
  const bgColorInput = document.getElementById("qrBgColorInput");
  const createBtn = document.getElementById("btnCreateQr");
  const placeholder = document.getElementById("qrPlaceholder");
  const resultImg = document.getElementById("qrResultImg");
  const downloadBtn = document.getElementById("btnDownloadQr");

  if (typeSelect && contentInput) {
    typeSelect.addEventListener("change", () => {
      const val = typeSelect.value;
      if (val === "url") {
        inputLabel.textContent = "Tautan URL / Website:";
        contentInput.placeholder = "https://contoh-website.com";
      } else if (val === "whatsapp") {
        inputLabel.textContent = "Nomor WhatsApp (dengan kode negara):";
        contentInput.placeholder = "628123456789";
      } else if (val === "wifi") {
        inputLabel.textContent = "Nama WiFi & Password (SSID,Password):";
        contentInput.placeholder = "NamaWiFi,PasswordRahasia";
      } else {
        inputLabel.textContent = "Isi Teks Bebas:";
        contentInput.placeholder = "Ketik teks pesan apa saja...";
      }
    });
  }

  if (createBtn) {
    createBtn.addEventListener("click", async () => {
      const rawText = contentInput.value.trim();
      if (!rawText) {
        alert("Masukkan konten atau tautan terlebih dahulu!");
        return;
      }

      let payloadText = rawText;
      const type = typeSelect ? typeSelect.value : "url";
      if (type === "whatsapp") {
        const cleanPhone = rawText.replace(/[^0-9]/g, "");
        payloadText = `https://wa.me/${cleanPhone}`;
      } else if (type === "wifi") {
        const parts = rawText.split(",");
        const ssid = parts[0]?.trim() || "WiFi";
        const pass = parts[1]?.trim() || "";
        payloadText = `WIFI:T:WPA;S:${ssid};P:${pass};;`;
      }

      createBtn.textContent = "⏳ Membuat QR Code...";
      createBtn.disabled = true;

      try {
        const res = await fetch("/api/tools/qr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: payloadText,
            color: colorInput.value,
            bgcolor: bgColorInput.value,
            size: "350x350",
          }),
        });
        const data = await res.json();
        if (!data.success) throw new Error(data.error || "Gagal membuat QR Code");

        placeholder.style.display = "none";
        resultImg.src = data.imageBase64;
        resultImg.style.display = "block";

        downloadBtn.href = data.imageBase64;
        downloadBtn.download = `qrcode_${Date.now()}.png`;
        downloadBtn.style.display = "inline-flex";
      } catch (err) {
        alert(`Gagal: ${err.message}`);
      } finally {
        createBtn.innerHTML = `${BTN_SVGS.bolt} Buat QR Code`;
        createBtn.disabled = false;
      }
    });
  }

  // QR Scanner
  const scanFileInput = document.getElementById("qrScanFileInput");
  const scanBtn = document.getElementById("btnScanQr");
  const scanResultText = document.getElementById("qrScanResultText");
  const scanActions = document.getElementById("qrScanActions");
  const copyResultBtn = document.getElementById("btnCopyQrResult");
  const openUrlBtn = document.getElementById("btnOpenQrUrl");

  let scanImageBase64 = null;
  if (scanFileInput) {
    scanFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) {
        scanImageBase64 = null;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        scanImageBase64 = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (scanBtn) {
    scanBtn.addEventListener("click", async () => {
      if (!scanImageBase64) {
        alert("Pilih file gambar QR Code terlebih dahulu!");
        return;
      }

      scanBtn.textContent = "Memindai QR Code...";
      scanBtn.disabled = true;

      try {
        // Coba scan di browser jika BarcodeDetector didukung
        let detectedText = null;
        if ("BarcodeDetector" in window) {
          try {
            const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
            const img = new Image();
            img.src = scanImageBase64;
            await new Promise(r => { img.onload = r; });
            const barcodes = await detector.detect(img);
            if (barcodes && barcodes.length > 0) {
              detectedText = barcodes[0].rawValue;
            }
          } catch (e) {
            // fallback
          }
        }

        // Jika tidak didukung BarcodeDetector, gunakan endpoint OCR
        if (!detectedText) {
          const res = await fetch("/api/tools/ocr", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image: scanImageBase64 }),
          });
          const data = await res.json();
          if (data.success && data.text) {
            detectedText = data.text.trim();
          }
        }

        if (detectedText) {
          scanResultText.textContent = detectedText;
          scanActions.style.display = "flex";

          if (/^https?:\/\//i.test(detectedText)) {
            openUrlBtn.href = detectedText;
            openUrlBtn.style.display = "inline-flex";
          } else {
            openUrlBtn.style.display = "none";
          }

          copyResultBtn.onclick = () => {
            navigator.clipboard.writeText(detectedText);
            copyResultBtn.textContent = "Tersalin!";
            setTimeout(() => { copyResultBtn.textContent = "Salin Teks"; }, 2000);
          };
        } else {
          scanResultText.textContent = "Tidak dapat membaca QR code dari gambar ini. Pastikan gambar jelas dan tidak terlalu buram.";
          scanActions.style.display = "none";
        }
      } catch (err) {
        alert(`Gagal: ${err.message}`);
      } finally {
        scanBtn.innerHTML = `${BTN_SVGS.search} Pindai & Baca Isi QR Code`;
        scanBtn.disabled = false;
      }
    });
  }
}

// ==========================================================================
// 19. Text-to-Speech Studio (Voice MP3)
// ==========================================================================
function initTtsStudio() {
  const textInput = document.getElementById("ttsTextInput");
  const langSelect = document.getElementById("ttsLangSelect");
  const playBtn = document.getElementById("btnPlayTts");
  const stopBtn = document.getElementById("btnStopTts");
  const audioPlayer = document.getElementById("ttsAudioPlayer");
  const downloadBtn = document.getElementById("btnDownloadTts");
  const placeholder = document.getElementById("ttsPlaceholder");

  if (!playBtn) return;

  playBtn.addEventListener("click", async () => {
    const text = textInput.value.trim();
    if (!text) {
      alert("Masukkan teks yang ingin diubah menjadi suara!");
      return;
    }

    const lang = langSelect.value;

    // 1. Putar langsung di browser via Web Speech API
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "id" ? "id-ID" : lang === "ja" ? "ja-JP" : lang === "ar" ? "ar-SA" : (lang === "en-gb" ? "en-GB" : "en-US");
      window.speechSynthesis.speak(u);
    }

    // 2. Dapatkan file MP3 dari server untuk player & tombol unduh
    playBtn.textContent = "⏳ Mengolah Audio...";
    playBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, lang }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal memproses audio TTS");

      placeholder.style.display = "none";
      audioPlayer.src = data.audioBase64;
      audioPlayer.style.display = "block";
      audioPlayer.play().catch(() => {});

      downloadBtn.href = data.audioBase64;
      downloadBtn.download = `suara_tts_${Date.now()}.mp3`;
      downloadBtn.style.display = "inline-flex";
    } catch (err) {
      console.warn("TTS MP3 download error:", err.message);
    } finally {
      playBtn.textContent = "▶️ Putar Suara";
      playBtn.disabled = false;
    }
  });

  stopBtn.addEventListener("click", () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioPlayer) {
      audioPlayer.pause();
      audioPlayer.currentTime = 0;
    }
  });
}

// ==========================================================================
// 20. Shortlink URL Generator Studio
// ==========================================================================
function initShortlinkStudio() {
  const urlInput = document.getElementById("shortlinkLongUrl");
  const processBtn = document.getElementById("btnProcessShortlink");
  const placeholder = document.getElementById("shortlinkPlaceholder");
  const resultCard = document.getElementById("shortlinkResultCard");
  const resultInput = document.getElementById("shortlinkResultInput");
  const copyBtn = document.getElementById("btnCopyShortlink");
  const visitBtn = document.getElementById("btnVisitShortlink");

  if (!processBtn) return;

  processBtn.addEventListener("click", async () => {
    let rawUrl = urlInput.value.trim();
    if (!rawUrl) {
      alert("Masukkan tautan URL yang ingin dipendekkan!");
      return;
    }

    if (!/^https?:\/\//i.test(rawUrl)) {
      rawUrl = "https://" + rawUrl;
    }

    processBtn.textContent = "⏳ Memendekkan URL...";
    processBtn.disabled = true;

    try {
      const res = await fetch("/api/tools/shortlink", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: rawUrl }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Gagal memendekkan tautan");

      placeholder.style.display = "none";
      resultInput.value = data.shortUrl;
      visitBtn.href = data.shortUrl;
      resultCard.style.display = "block";

      copyBtn.onclick = () => {
        navigator.clipboard.writeText(data.shortUrl);
        copyBtn.textContent = "Tersalin!";
        setTimeout(() => { copyBtn.textContent = "Salin"; }, 2000);
      };
    } catch (err) {
      alert(`Gagal: ${err.message}`);
    } finally {
      processBtn.innerHTML = `${BTN_SVGS.bolt} Pendekkan URL Sekarang`;
      processBtn.disabled = false;
    }
  });
}

// ==========================================================================
// 21. Portal Religi & Ibadah Studio (Al-Qur'an, Sholat, Alkitab)
// ==========================================================================
function initReligiStudio() {
  const tabQuran = document.getElementById("tabQuran");
  const tabPrayer = document.getElementById("tabPrayer");
  const tabBible = document.getElementById("tabBible");

  const quranPanel = document.getElementById("quranPanel");
  const prayerPanel = document.getElementById("prayerPanel");
  const biblePanel = document.getElementById("biblePanel");

  if (!tabQuran) return;

  function switchReligiTab(activeTab, activePanel) {
    [tabQuran, tabPrayer, tabBible].forEach((t) => t && t.classList.remove("active"));
    [quranPanel, prayerPanel, biblePanel].forEach((p) => p && (p.style.display = "none"));
    if (activeTab) activeTab.classList.add("active");
    if (activePanel) activePanel.style.display = "block";
  }

  tabQuran.addEventListener("click", () => switchReligiTab(tabQuran, quranPanel));
  tabPrayer.addEventListener("click", () => {
    switchReligiTab(tabPrayer, prayerPanel);
    if (!prayerLoaded) {
      loadPrayerTimes("Jakarta");
    }
  });
  tabBible.addEventListener("click", () => switchReligiTab(tabBible, biblePanel));

  // 1. Al-Qur'an Digital
  const surahSelect = document.getElementById("quranSurahSelect");
  const ayatInput = document.getElementById("quranAyatInput");
  const readBtn = document.getElementById("btnReadQuran");
  const surahHeader = document.getElementById("quranSurahHeader");
  const surahTitle = document.getElementById("quranSurahTitle");
  const surahSubtitle = document.getElementById("quranSurahSubtitle");
  const surahArabic = document.getElementById("quranSurahArabic");
  const ayatContainer = document.getElementById("quranAyatContainer");

  let surahListLoaded = false;
  async function loadSurahList() {
    if (surahListLoaded || !surahSelect) return;
    try {
      const res = await fetch("/api/tools/quran/surahs");
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        surahSelect.innerHTML = data.data.map((s) =>
          `<option value="${s.nomor}">${s.nomor}. ${s.namaLatin} (${s.arti} - ${s.jumlahAyat} Ayat)</option>`
        ).join("");
        surahListLoaded = true;
      }
    } catch (e) {
      surahSelect.innerHTML = '<option value="1">1. Al-Fatihah (Pembukaan)</option>';
    }
  }
  loadSurahList();

  if (readBtn) {
    readBtn.addEventListener("click", async () => {
      const surahNum = surahSelect.value || "1";
      const targetAyat = parseInt(ayatInput.value, 10);

      readBtn.textContent = "⏳ Membaca...";
      readBtn.disabled = true;
      ayatContainer.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 30px;">⏳ Memuat ayat-ayat suci Al-Qur\'an...</div>';

      try {
        const res = await fetch(`/api/tools/quran/detail?surah=${encodeURIComponent(surahNum)}`);
        const data = await res.json();
        if (!data.success || !data.data) throw new Error(data.error || "Gagal memuat surat Al-Qur'an");

        const detail = data.data;
        if (surahHeader) {
          surahHeader.style.display = "block";
          surahTitle.textContent = `${detail.nomor}. ${detail.namaLatin} (${detail.arti})`;
          surahSubtitle.textContent = `${(detail.tempatTurun || "").toUpperCase()} • ${detail.jumlahAyat} Ayat`;
          surahArabic.textContent = detail.nama;
        }

        const ayatList = detail.ayat || [];
        if (!ayatList.length) {
          ayatContainer.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 30px;">Ayat tidak ditemukan.</div>';
          return;
        }

        ayatContainer.innerHTML = ayatList.map((a) => {
          const isHighlighted = targetAyat && a.nomorAyat === targetAyat;
          return `
            <div id="ayat-${a.nomorAyat}" class="ayat-card" style="background: var(--surface); border: 1px solid ${isHighlighted ? 'var(--accent)' : 'var(--line)'}; border-radius: var(--radius-md); padding: 16px; margin-bottom: 12px; transition: transform 0.2s ease;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <span style="background: ${isHighlighted ? 'var(--accent)' : 'var(--surface-alt)'}; color: ${isHighlighted ? '#fff' : 'var(--accent)'}; font-size: 0.78rem; font-weight: 700; padding: 2px 10px; border-radius: 12px; border: 1px solid var(--accent);">Ayat ${a.nomorAyat}</span>
                <button class="btn-copy-ayat" data-copy="${escapeHtml(a.teksArab + '\n\n' + a.teksIndonesia)}" style="background: transparent; border: 1px solid var(--line); color: var(--text-muted); cursor: pointer; border-radius: var(--radius-sm); padding: 4px 8px; font-size: 0.8rem;">Salin</button>
              </div>
              <div style="font-size: 1.55rem; font-family: 'Amiri', 'Traditional Arabic', serif; line-height: 2.3; text-align: right; color: var(--text-color); margin-bottom: 10px;" dir="rtl">${a.teksArab}</div>
              <div style="font-size: 0.88rem; color: var(--accent); font-style: italic; margin-bottom: 6px; line-height: 1.4;">${a.teksLatin}</div>
              <div style="font-size: 0.92rem; color: var(--text-color); line-height: 1.55;">${a.teksIndonesia}</div>
            </div>
          `;
        }).join("");

        ayatContainer.querySelectorAll(".btn-copy-ayat").forEach((btn) => {
          btn.addEventListener("click", () => {
            const txt = btn.getAttribute("data-copy");
            navigator.clipboard.writeText(txt);
            btn.textContent = "Tersalin!";
            setTimeout(() => { btn.textContent = "Salin"; }, 2000);
          });
        });

        if (targetAyat) {
          const targetEl = document.getElementById(`ayat-${targetAyat}`);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      } catch (err) {
        ayatContainer.innerHTML = `<div style="text-align: center; color: var(--rose); padding: 30px;">${escapeHtml(err.message)}</div>`;
      } finally {
        readBtn.textContent = "Buka Surat";
        readBtn.disabled = false;
      }
    });
  }

  // 2. Jadwal Sholat Kota
  const cityInput = document.getElementById("prayerCityInput");
  const searchPrayerBtn = document.getElementById("btnSearchPrayer");
  const prayerResultCard = document.getElementById("prayerResultCard");
  const prayerCityTitle = document.getElementById("prayerCityTitle");
  const prayerDateHijri = document.getElementById("prayerDateHijri");
  const prayerDateMasehi = document.getElementById("prayerDateMasehi");

  const timeImsak = document.getElementById("timeImsak");
  const timeSubuh = document.getElementById("timeSubuh");
  const timeTerbit = document.getElementById("timeTerbit");
  const timeDzuhur = document.getElementById("timeDzuhur");
  const timeAshar = document.getElementById("timeAshar");
  const timeMaghrib = document.getElementById("timeMaghrib");
  const timeIsya = document.getElementById("timeIsya");

  let prayerLoaded = false;
  async function loadPrayerTimes(cityName) {
    const city = (cityName || (cityInput ? cityInput.value : "Jakarta")).trim() || "Jakarta";
    if (searchPrayerBtn) {
      searchPrayerBtn.textContent = "⏳ Mencari...";
      searchPrayerBtn.disabled = true;
    }

    try {
      const res = await fetch(`/api/tools/prayer?city=${encodeURIComponent(city)}`);
      const data = await res.json();
      if (!data.success || !data.data) throw new Error(data.error || "Jadwal sholat tidak ditemukan");

      const t = data.data;
      if (prayerResultCard) prayerResultCard.style.display = "block";
      if (prayerCityTitle) prayerCityTitle.textContent = `Kota ${t.city}${t.province && t.province !== '-' ? ', ' + t.province : ''}`;
      if (prayerDateHijri) prayerDateHijri.textContent = t.tanggalHijriah || "Tanggal Hijriah";
      if (prayerDateMasehi) prayerDateMasehi.textContent = t.tanggalMasehi || "Hari Ini";

      if (timeImsak) timeImsak.textContent = t.imsak || "--:--";
      if (timeSubuh) timeSubuh.textContent = t.subuh || "--:--";
      if (timeTerbit) timeTerbit.textContent = t.terbit || "--:--";
      if (timeDzuhur) timeDzuhur.textContent = t.dzuhur || "--:--";
      if (timeAshar) timeAshar.textContent = t.ashar || "--:--";
      if (timeMaghrib) timeMaghrib.textContent = t.maghrib || "--:--";
      if (timeIsya) timeIsya.textContent = t.isya || "--:--";

      prayerLoaded = true;
    } catch (err) {
      alert(`Jadwal Sholat: ${err.message}`);
    } finally {
      if (searchPrayerBtn) {
        searchPrayerBtn.innerHTML = `${BTN_SVGS.search} Cari Jadwal`;
        searchPrayerBtn.disabled = false;
      }
    }
  }

  if (searchPrayerBtn) searchPrayerBtn.addEventListener("click", () => loadPrayerTimes());
  if (cityInput) {
    cityInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") loadPrayerTimes();
    });
  }

  // 3. Alkitab Digital
  const bibleInput = document.getElementById("biblePassageInput");
  const searchBibleBtn = document.getElementById("btnSearchBible");
  const bibleContainer = document.getElementById("bibleVerseContainer");

  async function loadBiblePassage() {
    const passage = (bibleInput ? bibleInput.value : "").trim();
    if (!passage) {
      alert("Masukkan referensi kitab dan pasal (contoh: Yohanes 3:16)!");
      return;
    }

    if (searchBibleBtn) {
      searchBibleBtn.textContent = "⏳ Mencari...";
      searchBibleBtn.disabled = true;
    }
    bibleContainer.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 20px;">⏳ Memuat ayat Alkitab...</div>';

    try {
      const res = await fetch(`/api/tools/alkitab?passage=${encodeURIComponent(passage)}`);
      const data = await res.json();
      if (!data.success || !Array.isArray(data.data)) throw new Error(data.error || "Ayat tidak ditemukan");

      bibleContainer.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1px solid var(--line); padding-bottom: 8px;">
          <h3 style="margin: 0; font-size: 1.1rem; color: var(--accent);">${escapeHtml(data.passage || passage)}</h3>
          <button id="btnCopyAllBible" class="btn-solid" style="padding: 4px 10px; font-size: 0.82rem;">Salin Semua</button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${data.data.map(v => `
            <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 12px;">
              <span style="font-weight: 700; color: var(--accent); margin-right: 8px;">[${escapeHtml(v.ref)}]</span>
              <span style="line-height: 1.6; color: var(--text-color);">${escapeHtml(v.text)}</span>
            </div>
          `).join("")}
        </div>
      `;

      const copyAllBtn = document.getElementById("btnCopyAllBible");
      if (copyAllBtn) {
        copyAllBtn.addEventListener("click", () => {
          const fullText = data.data.map(v => `[${v.ref}] ${v.text}`).join("\n");
          navigator.clipboard.writeText(`${data.passage || passage}\n\n${fullText}`);
          copyAllBtn.textContent = "Tersalin!";
          setTimeout(() => { copyAllBtn.textContent = "Salin Semua"; }, 2000);
        });
      }
    } catch (err) {
      bibleContainer.innerHTML = `<div style="text-align: center; color: var(--rose); padding: 20px;">${escapeHtml(err.message)}</div>`;
    } finally {
      if (searchBibleBtn) {
        searchBibleBtn.innerHTML = `${BTN_SVGS.search} Cari Ayat`;
        searchBibleBtn.disabled = false;
      }
    }
  }

  if (searchBibleBtn) searchBibleBtn.addEventListener("click", loadBiblePassage);
  if (bibleInput) {
    bibleInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") loadBiblePassage();
    });
  }
}

// ==========================================================================
// 22. Kamus KBBI & Ensiklopedia Wikipedia Studio
// ==========================================================================
function initEncyclopediaStudio() {
  const tabKbbi = document.getElementById("tabKbbi");
  const tabWiki = document.getElementById("tabWiki");
  const kbbiPanel = document.getElementById("kbbiPanel");
  const wikiPanel = document.getElementById("wikiPanel");

  if (!tabKbbi) return;

  tabKbbi.addEventListener("click", () => {
    tabKbbi.classList.add("active");
    if (tabWiki) tabWiki.classList.remove("active");
    if (kbbiPanel) kbbiPanel.style.display = "block";
    if (wikiPanel) wikiPanel.style.display = "none";
  });

  if (tabWiki) {
    tabWiki.addEventListener("click", () => {
      tabWiki.classList.add("active");
      tabKbbi.classList.remove("active");
      if (wikiPanel) wikiPanel.style.display = "block";
      if (kbbiPanel) kbbiPanel.style.display = "none";
    });
  }

  // 1. KBBI
  const kbbiInput = document.getElementById("kbbiInput");
  const searchKbbiBtn = document.getElementById("btnSearchKbbi");
  const kbbiResultBox = document.getElementById("kbbiResultBox");

  async function searchKbbi() {
    const word = (kbbiInput ? kbbiInput.value : "").trim();
    if (!word) {
      alert("Masukkan kata yang ingin dicari di KBBI!");
      return;
    }

    if (searchKbbiBtn) {
      searchKbbiBtn.textContent = "⏳ Mencari...";
      searchKbbiBtn.disabled = true;
    }
    kbbiResultBox.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 20px;">⏳ Membaca Kamus Besar Bahasa Indonesia...</div>';

    try {
      const res = await fetch(`/api/tools/kbbi?q=${encodeURIComponent(word)}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Definisi kata tidak ditemukan di KBBI");

      kbbiResultBox.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; border-bottom: 1px solid var(--line); padding-bottom: 10px;">
          <div>
            <h3 style="margin: 0; font-size: 1.25rem; color: var(--accent); text-transform: capitalize;">${escapeHtml(data.word)}</h3>
            <span style="font-size: 0.8rem; background: var(--surface); color: var(--text-muted); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--line);">KBBI Daring</span>
          </div>
          <button id="btnCopyKbbi" class="btn-solid" style="padding: 4px 10px; font-size: 0.82rem;">Salin Arti</button>
        </div>
        <p style="font-size: 1rem; line-height: 1.7; color: var(--text-color); margin: 0;">${escapeHtml(data.definition)}</p>
      `;

      const copyBtn = document.getElementById("btnCopyKbbi");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard.writeText(`${data.word}: ${data.definition}`);
          copyBtn.textContent = "Tersalin!";
          setTimeout(() => { copyBtn.textContent = "Salin Arti"; }, 2000);
        });
      }
    } catch (err) {
      kbbiResultBox.innerHTML = `<div style="color: var(--rose); text-align: center; padding: 20px;">${escapeHtml(err.message)}</div>`;
    } finally {
      if (searchKbbiBtn) {
        searchKbbiBtn.innerHTML = `${BTN_SVGS.search} Cari di KBBI`;
        searchKbbiBtn.disabled = false;
      }
    }
  }

  if (searchKbbiBtn) searchKbbiBtn.addEventListener("click", searchKbbi);
  if (kbbiInput) {
    kbbiInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchKbbi();
    });
  }

  // 2. Wikipedia
  const wikiInput = document.getElementById("wikiInput");
  const searchWikiBtn = document.getElementById("btnSearchWiki");
  const wikiResultBox = document.getElementById("wikiResultBox");

  async function searchWiki() {
    const q = (wikiInput ? wikiInput.value : "").trim();
    if (!q) {
      alert("Masukkan topik ensiklopedia Wikipedia!");
      return;
    }

    if (searchWikiBtn) {
      searchWikiBtn.textContent = "⏳ Mencari...";
      searchWikiBtn.disabled = true;
    }
    wikiResultBox.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 20px;">⏳ Membaca ringkasan artikel Wikipedia...</div>';

    try {
      const res = await fetch(`/api/tools/wikipedia?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!data.success || !data.data) throw new Error(data.error || "Artikel tidak ditemukan di Wikipedia Indonesia");

      const item = data.data;
      wikiResultBox.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; border-bottom: 1px solid var(--line); padding-bottom: 10px;">
          <div>
            <h3 style="margin: 0; font-size: 1.25rem; color: var(--accent);">${escapeHtml(item.title)}</h3>
            <span style="font-size: 0.8rem; background: var(--surface); color: var(--text-muted); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--line);">Wikipedia Indonesia</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button id="btnCopyWiki" class="btn-solid" style="padding: 4px 10px; font-size: 0.82rem;">Salin</button>
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="padding: 4px 10px; font-size: 0.82rem; text-decoration: none;">Buka Web</a>
          </div>
        </div>
        <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-color); margin: 0;">${escapeHtml(item.extract || "Ringkasan teks tidak tersedia.")}</p>
      `;

      const copyBtn = document.getElementById("btnCopyWiki");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard.writeText(`${item.title}\n\n${item.extract}\n\nSumber: ${item.url}`);
          copyBtn.textContent = "Tersalin!";
          setTimeout(() => { copyBtn.textContent = "Salin"; }, 2000);
        });
      }
    } catch (err) {
      wikiResultBox.innerHTML = `<div style="color: var(--rose); text-align: center; padding: 20px;">${escapeHtml(err.message)}</div>`;
    } finally {
      if (searchWikiBtn) {
        searchWikiBtn.innerHTML = `${BTN_SVGS.search} Cari di Wikipedia`;
        searchWikiBtn.disabled = false;
      }
    }
  }

  if (searchWikiBtn) searchWikiBtn.addEventListener("click", searchWiki);
  if (wikiInput) {
    wikiInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchWiki();
    });
  }
}

// ==========================================================================
// 23. Cuaca & Kode Pos Indonesia Studio
// ==========================================================================
function initGeoInfoStudio() {
  const tabWeather = document.getElementById("tabWeather");
  const tabKodepos = document.getElementById("tabKodepos");
  const weatherPanel = document.getElementById("weatherPanel");
  const kodeposPanel = document.getElementById("kodeposPanel");

  if (!tabWeather) return;

  tabWeather.addEventListener("click", () => {
    tabWeather.classList.add("active");
    if (tabKodepos) tabKodepos.classList.remove("active");
    if (weatherPanel) weatherPanel.style.display = "block";
    if (kodeposPanel) kodeposPanel.style.display = "none";
  });

  if (tabKodepos) {
    tabKodepos.addEventListener("click", () => {
      tabKodepos.classList.add("active");
      tabWeather.classList.remove("active");
      if (kodeposPanel) kodeposPanel.style.display = "block";
      if (weatherPanel) weatherPanel.style.display = "none";
    });
  }

  // 1. Cuaca Kota
  const weatherInput = document.getElementById("weatherCityInput");
  const searchWeatherBtn = document.getElementById("btnSearchWeather");
  const weatherResultBox = document.getElementById("weatherResultBox");

  async function checkWeather(cityName) {
    const city = (cityName || (weatherInput ? weatherInput.value : "Jakarta")).trim() || "Jakarta";
    if (searchWeatherBtn) {
      searchWeatherBtn.textContent = "⏳ Mengecek...";
      searchWeatherBtn.disabled = true;
    }
    weatherResultBox.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 25px;">⏳ Mengambil data cuaca real-time...</div>';

    try {
      const res = await fetch(`/api/tools/weather?q=${encodeURIComponent(city)}`);
      const data = await res.json();
      if (!data.success || !data.data) throw new Error(data.error || "Data cuaca tidak ditemukan");

      const w = data.data;
      weatherResultBox.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; border-bottom: 1px solid var(--line); padding-bottom: 12px;">
          <div>
            <h3 style="margin: 0; font-size: 1.25rem; color: var(--text-color);">${escapeHtml(w.location)}</h3>
            <span style="font-size: 0.82rem; color: var(--text-muted);">${escapeHtml(w.localTime || "")}</span>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 2rem; font-weight: 800; color: var(--accent); line-height: 1;">${w.temperature}&deg;C <span style="font-size: 1rem; font-weight: 500; color: var(--text-muted);">(${w.tempF}&deg;F)</span></div>
            <div style="font-size: 0.9rem; font-weight: 600; color: var(--text-color); margin-top: 4px;">${escapeHtml(w.condition)} • Terasa ${w.feelsLikeC}&deg;C</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px;">
          <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 10px; text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted);">KELEMBAPAN</div>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 2px;">${w.humidity}%</div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 10px; text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted);">PELUANG HUJAN</div>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 2px;">${w.rainChance}%</div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 10px; text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted);">KECEPATAN ANGIN</div>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 2px;">${w.windSpeed} mph ${w.windDir}</div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 10px; text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted);">INDEKS UV</div>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 2px;">${w.uv} (${escapeHtml(w.uvCategory)})</div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 10px; text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted);">TERBIT MATAHARI</div>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 2px;">${w.sunrise || "-"}</div>
          </div>
          <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 10px; text-align: center;">
            <div style="font-size: 0.75rem; color: var(--text-muted);">TERBENAM</div>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 2px;">${w.sunset || "-"}</div>
          </div>
        </div>
      `;
    } catch (err) {
      weatherResultBox.innerHTML = `<div style="color: var(--rose); text-align: center; padding: 25px;">${escapeHtml(err.message)}</div>`;
    } finally {
      if (searchWeatherBtn) {
        searchWeatherBtn.innerHTML = `${BTN_SVGS.search} Cek Cuaca`;
        searchWeatherBtn.disabled = false;
      }
    }
  }

  if (searchWeatherBtn) searchWeatherBtn.addEventListener("click", () => checkWeather());
  if (weatherInput) {
    weatherInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") checkWeather();
    });
  }

  // 2. Kode Pos Indonesia
  const kodeposInput = document.getElementById("kodeposQueryInput");
  const searchKodeposBtn = document.getElementById("btnSearchKodepos");
  const kodeposResultBox = document.getElementById("kodeposResultBox");

  async function searchKodepos() {
    const q = (kodeposInput ? kodeposInput.value : "").trim();
    if (!q) {
      alert("Masukkan nama kelurahan, kecamatan, kota, atau nomor kode pos 5 digit!");
      return;
    }

    if (searchKodeposBtn) {
      searchKodeposBtn.textContent = "⏳ Mencari...";
      searchKodeposBtn.disabled = true;
    }
    kodeposResultBox.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 20px;">⏳ Membaca database pos se-Indonesia...</div>';

    try {
      const res = await fetch(`/api/tools/kodepos?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!data.success || !Array.isArray(data.data) || !data.data.length) {
        throw new Error(`Tidak ditemukan hasil untuk "${q}". Coba kata kunci yang lebih spesifik.`);
      }

      kodeposResultBox.innerHTML = `
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">Ditemukan ${data.data.length} hasil untuk "${escapeHtml(q)}":</div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${data.data.map(item => `
            <div style="background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span style="font-size: 1.1rem; font-weight: 800; color: var(--accent); letter-spacing: 0.5px;">${escapeHtml(item.postalCode || "-")}</span>
                  ${item.village ? `<span style="font-weight: 600; color: var(--text-color);">${escapeHtml(item.village)}</span>` : ""}
                </div>
                <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 3px;">
                  Kec: ${escapeHtml(item.district || "-")} • Kota/Kab: ${escapeHtml(item.city || "-")} • Prov: ${escapeHtml(item.province || "-")}
                </div>
              </div>
              <button class="btn-copy-kodepos" data-code="${escapeHtml(item.postalCode)}" style="background: var(--surface-alt); border: 1px solid var(--line); color: var(--text-color); cursor: pointer; border-radius: var(--radius-sm); padding: 4px 10px; font-size: 0.8rem;">Salin Kode</button>
            </div>
          `).join("")}
        </div>
      `;

      kodeposResultBox.querySelectorAll(".btn-copy-kodepos").forEach(btn => {
        btn.addEventListener("click", () => {
          const code = btn.getAttribute("data-code");
          navigator.clipboard.writeText(code);
          btn.textContent = "Tersalin!";
          setTimeout(() => { btn.textContent = "Salin Kode"; }, 2000);
        });
      });
    } catch (err) {
      kodeposResultBox.innerHTML = `<div style="color: var(--rose); text-align: center; padding: 20px;">${escapeHtml(err.message)}</div>`;
    } finally {
      if (searchKodeposBtn) {
        searchKodeposBtn.innerHTML = `${BTN_SVGS.search} Cari Kode Pos`;
        searchKodeposBtn.disabled = false;
      }
    }
  }

  if (searchKodeposBtn) searchKodeposBtn.addEventListener("click", searchKodepos);
  if (kodeposInput) {
    kodeposInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchKodepos();
    });
  }
}

// ==========================================================================
// 24. Pencari Lirik Lagu Studio
// ==========================================================================
function initLyricsStudio() {
  const artistInput = document.getElementById("lyricsArtistInput");
  const titleInput = document.getElementById("lyricsTitleInput");
  const searchBtn = document.getElementById("btnSearchLyrics");
  const resultCard = document.getElementById("lyricsResultCard");
  const displayTitle = document.getElementById("lyricsDisplayTitle");
  const displayArtist = document.getElementById("lyricsDisplayArtist");
  const lyricsContent = document.getElementById("lyricsContentText");
  const copyBtn = document.getElementById("btnCopyLyrics");
  const placeholder = document.getElementById("lyricsPlaceholder");

  if (!searchBtn) return;

  async function searchLyrics() {
    const artist = (artistInput ? artistInput.value : "").trim();
    const title = (titleInput ? titleInput.value : "").trim();

    if (!title) {
      alert("Masukkan judul lagu yang ingin dicari!");
      if (titleInput) titleInput.focus();
      return;
    }

    searchBtn.textContent = "⏳ Mencari Lirik...";
    searchBtn.disabled = true;

    try {
      const res = await fetch(`/api/tools/lyrics?artist=${encodeURIComponent(artist)}&title=${encodeURIComponent(title)}`);
      const data = await res.json();
      if (!data.success || !data.lyrics) {
        throw new Error(data.error || `Lirik lagu "${title}" tidak ditemukan. Pastikan judul dan nama artis sudah benar.`);
      }

      if (placeholder) placeholder.style.display = "none";
      if (resultCard) resultCard.style.display = "block";

      if (displayTitle) displayTitle.textContent = data.title || title;
      if (displayArtist) displayArtist.textContent = data.artist || (artist || "Artis");
      if (lyricsContent) lyricsContent.textContent = data.lyrics;

      if (copyBtn) {
        copyBtn.onclick = () => {
          const textToCopy = `${data.title} - ${data.artist}\n\n${data.lyrics}`;
          navigator.clipboard.writeText(textToCopy);
          copyBtn.textContent = "Tersalin!";
          setTimeout(() => { copyBtn.textContent = "Salin Lirik"; }, 2000);
        };
      }
    } catch (err) {
      alert(`Pencarian Lirik: ${err.message}`);
    } finally {
      searchBtn.innerHTML = `${BTN_SVGS.search} Cari Lirik`;
      searchBtn.disabled = false;
    }
  }

  searchBtn.addEventListener("click", searchLyrics);
  if (artistInput) {
    artistInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchLyrics();
    });
  }
  if (titleInput) {
    titleInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchLyrics();
    });
  }
}
