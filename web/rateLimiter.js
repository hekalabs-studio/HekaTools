/**
 * HekaTools - In-Memory Sliding Window Rate Limiter
 * Melindungi backend dari spam request, abuse API LLM, dan overload CPU/RAM.
 */

// Konfigurasi batas request per menit (window 60 detik)
const RATE_LIMIT_CONFIG = {
  // Operasi berat AI & Media Processing: Gemini, DeepSeek, ImageGen, OCR, Sharp, FFmpeg
  heavy: {
    maxRequests: 20,
    windowMs: 60 * 1000,
    message: "Terlalu banyak permintaan AI / Media. Mohon tunggu sebentar sebelum mencoba lagi.",
  },
  // Operasi Download Medsos (yt-dlp, TikWM, Pinterest, CapCut)
  download: {
    maxRequests: 12,
    windowMs: 60 * 1000,
    message: "Batas unduhan per menit tercapai. Silakan coba lagi dalam beberapa detik.",
  },
  // API Umum (Status, Cuaca, Al-Quran, Kodepos, KBBI, dll)
  general: {
    maxRequests: 60,
    windowMs: 60 * 1000,
    message: "Terlalu banyak permintaan API. Mohon perlambat aktivitas Anda.",
  },
};

// Map penyimpanan request timestamps per IP & bucket: Map<"bucket:ip", number[]>
const requestStore = new Map();

// Pembersihan berkala memori setiap 5 menit
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
setInterval(() => {
  const now = Date.now();
  for (const [key, timestamps] of requestStore.entries()) {
    const validTimestamps = timestamps.filter((t) => now - t < 120 * 1000);
    if (validTimestamps.length === 0) {
      requestStore.delete(key);
    } else {
      requestStore.set(key, validTimestamps);
    }
  }
}, CLEANUP_INTERVAL_MS).unref();

/**
 * Ekstraksi IP Client yang aman (mendukung proxy Nginx, Cloudflare, dll)
 */
function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (forwarded && typeof forwarded === "string") {
    const firstIp = forwarded.split(",")[0].trim();
    if (firstIp) return firstIp;
  }
  const realIp = req.headers["x-real-ip"];
  if (realIp && typeof realIp === "string") return realIp.trim();
  const cfIp = req.headers["cf-connecting-ip"];
  if (cfIp && typeof cfIp === "string") return cfIp.trim();

  return req.socket?.remoteAddress || "127.0.0.1";
}

/**
 * Cek apakah request diperbolehkan berdasarkan bucket
 * @param {import('http').IncomingMessage} req
 * @param {'heavy'|'download'|'general'} bucket
 * @returns {{ allowed: boolean, limit: number, remaining: number, resetSeconds: number, message: string }}
 */
function checkRateLimit(req, bucket = "general") {
  const config = RATE_LIMIT_CONFIG[bucket] || RATE_LIMIT_CONFIG.general;
  const ip = getClientIp(req);
  const key = `${bucket}:${ip}`;
  const now = Date.now();

  const timestamps = (requestStore.get(key) || []).filter((t) => now - t < config.windowMs);

  if (timestamps.length >= config.maxRequests) {
    const oldest = timestamps[0];
    const resetMs = Math.max(0, config.windowMs - (now - oldest));
    const resetSeconds = Math.ceil(resetMs / 1000);

    return {
      allowed: false,
      limit: config.maxRequests,
      remaining: 0,
      resetSeconds,
      message: config.message,
    };
  }

  timestamps.push(now);
  requestStore.set(key, timestamps);

  return {
    allowed: true,
    limit: config.maxRequests,
    remaining: config.maxRequests - timestamps.length,
    resetSeconds: Math.ceil(config.windowMs / 1000),
    message: "",
  };
}

/**
 * Helper middleware untuk server HTTP native
 * @param {import('http').IncomingMessage} req
 * @param {import('http').ServerResponse} res
 * @param {'heavy'|'download'|'general'} bucket
 * @returns {boolean} true jika boleh lanjut, false jika diblokir (sudah dikirim response 429)
 */
function guardRateLimit(req, res, bucket = "general") {
  const check = checkRateLimit(req, bucket);

  res.setHeader("X-RateLimit-Limit", check.limit);
  res.setHeader("X-RateLimit-Remaining", check.remaining);
  res.setHeader("X-RateLimit-Reset", check.resetSeconds);

  if (!check.allowed) {
    res.writeHead(429, {
      "Content-Type": "application/json; charset=utf-8",
      "Retry-After": check.resetSeconds,
      "Access-Control-Allow-Origin": "*",
    });
    res.end(
      JSON.stringify({
        success: false,
        error: check.message,
        retryAfter: check.resetSeconds,
        rateLimited: true,
      })
    );
    return false;
  }

  return true;
}

module.exports = {
  getClientIp,
  checkRateLimit,
  guardRateLimit,
  RATE_LIMIT_CONFIG,
};
