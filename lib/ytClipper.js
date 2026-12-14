/**
 * HekaTools - YouTube Video Clipper & Trimmer Engine
 * Memungkinkan pemotongan segmen video/audio YouTube secara langsung menggunakan yt-dlp
 * tanpa mengunduh keseluruhan berkas (menghemat kuota, RAM server, dan waktu pemrosesan).
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { resolveBinary, BIN_DIR } = require("./binaries");
const { spawnWithTimeout } = require("./spawnWithTimeout");
const { isLowSpec } = require("./systemSpecs");
const { storeExistingFile, STORAGE_DIR } = require("../web/mediaStore");

const COOKIES_FILE = path.join(__dirname, "..", "data", "cookies.txt");
const MAX_CLIP_DURATION_SEC = 15 * 60; // Batas maksimal 15 menit per klip
const CLIP_TIMEOUT_MS = 5 * 60 * 1000; // Timeout 5 menit

/**
 * Validasi apakah URL merupakan tautan YouTube yang sah
 * @param {string} url
 * @returns {boolean}
 */
function isValidYoutubeUrl(url) {
  if (!url || typeof url !== "string") return false;
  return /^(https?:\/\/)?(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/|live\/)|youtu\.be\/)/i.test(url.trim());
}

/**
 * Mengubah string waktu (HH:MM:SS, MM:SS, atau detik) menjadi total detik integer
 * @param {string|number} timeStr
 * @returns {number}
 */
function parseTimeToSeconds(timeStr) {
  if (typeof timeStr === "number") return Math.max(0, Math.floor(timeStr));
  if (!timeStr || typeof timeStr !== "string") return 0;

  const clean = timeStr.trim().replace(/^[\*\s]+/, "");
  if (!clean) return 0;

  // Jika input berupa angka detik murni (misal "90" atau "120.5")
  if (/^\d+(\.\d+)?$/.test(clean)) {
    return Math.max(0, Math.floor(parseFloat(clean)));
  }

  const parts = clean.split(":").map((p) => parseFloat(p) || 0);
  if (parts.length === 3) {
    // HH:MM:SS
    return Math.max(0, Math.floor(parts[0] * 3600 + parts[1] * 60 + parts[2]));
  }
  if (parts.length === 2) {
    // MM:SS
    return Math.max(0, Math.floor(parts[0] * 60 + parts[1]));
  }
  return 0;
}

/**
 * Mengubah detik menjadi format waktu standar (HH:MM:SS atau MM:SS)
 * @param {number} seconds
 * @returns {string}
 */
function formatSecondsToTime(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n) => String(n).padStart(2, "0");

  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

/**
 * Mengambil metadata dasar video YouTube (judul, total durasi, thumbnail, channel)
 * @param {string} url
 * @returns {Promise<{ title: string, duration: number, durationFormatted: string, thumbnail: string, author: string, url: string }>}
 */
async function getVideoMetadata(url) {
  if (!isValidYoutubeUrl(url)) {
    throw new Error("URL tidak valid. Masukkan tautan video YouTube resmi (contoh: https://www.youtube.com/watch?v=...)");
  }

  return new Promise((resolve, reject) => {
    const bin = resolveBinary("yt-dlp");
    const args = [
      "--dump-json",
      "--no-playlist",
      "--no-warnings",
      "--no-update",
      url.trim(),
    ];

    if (fs.existsSync(COOKIES_FILE)) {
      args.unshift("--cookies", COOKIES_FILE);
    }

    const { proc, isTimedOut } = spawnWithTimeout(bin, args, { timeoutMs: 30000 });
    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    proc.on("error", (err) => {
      reject(new Error(`Gagal menjalankan engine clipper: ${err.message}`));
    });

    proc.on("close", (code) => {
      if (isTimedOut()) {
        return reject(new Error("Pemeriksaan info video melebihi batas waktu (timeout). Silakan periksa kembali tautan Anda."));
      }
      if (code !== 0) {
        return reject(new Error(`Gagal mengambil informasi video: ${stderr.slice(-300) || "Video tidak ditemukan atau dibatasi."}`));
      }

      try {
        const firstLine = stdout.trim().split("\n")[0];
        const data = JSON.parse(firstLine);
        const duration = Math.floor(data.duration || 0);

        resolve({
          title: data.title || "Video YouTube",
          duration,
          durationFormatted: formatSecondsToTime(duration),
          thumbnail: data.thumbnail || (data.thumbnails && data.thumbnails[0] && data.thumbnails[0].url) || "",
          author: data.uploader || data.channel || "YouTube",
          url: url.trim(),
        });
      } catch (e) {
        reject(new Error(`Gagal memproses data metadata video: ${e.message}`));
      }
    });
  });
}

/**
 * Memotong dan mengunduh segmen klip YouTube secara efisien tanpa mendownload keseluruhan video.
 * @param {string} url - Tautan video YouTube
 * @param {object} options
 * @param {string|number} options.startTime - Waktu mulai (contoh: "00:01:30" atau 90)
 * @param {string|number} options.endTime - Waktu selesai (contoh: "00:03:00" atau 180)
 * @param {string} [options.format="video"] - "video" (MP4) atau "audio" (MP3)
 * @returns {Promise<{ success: boolean, title: string, duration: number, durationFormatted: string, downloadUrl: string, previewUrl: string, filename: string, size: number, format: string }>}
 */
async function cutYoutubeClip(url, options = {}) {
  if (!isValidYoutubeUrl(url)) {
    throw new Error("Tautan video YouTube tidak valid. Harap periksa kembali tautan yang dimasukkan.");
  }

  const startSec = parseTimeToSeconds(options.startTime);
  const endSec = parseTimeToSeconds(options.endTime);

  if (endSec <= startSec) {
    throw new Error("Waktu selesai klip harus lebih besar daripada waktu mulai klip.");
  }

  const clipDuration = endSec - startSec;
  if (clipDuration > MAX_CLIP_DURATION_SEC) {
    throw new Error(`Durasi klip maksimal adalah ${MAX_CLIP_DURATION_SEC / 60} menit per pemotongan agar proses tetap cepat dan server stabil.`);
  }

  const format = (options.format || "video").toLowerCase();
  const isAudio = format === "audio" || format === "mp3";
  const startStr = formatSecondsToTime(startSec);
  const endStr = formatSecondsToTime(endSec);

  const fileId = crypto.randomBytes(8).toString("hex");
  const tempPrefix = `clip_${fileId}`;
  const outputTemplate = path.join(STORAGE_DIR, `${tempPrefix}.%(ext)s`);

  const bin = resolveBinary("yt-dlp");
  const localFfmpeg = process.platform === "win32" ? path.join(BIN_DIR, "ffmpeg.exe") : path.join(BIN_DIR, "ffmpeg");

  const args = [];
  if (fs.existsSync(localFfmpeg)) {
    args.push("--ffmpeg-location", BIN_DIR);
  }
  if (process.execPath) {
    args.push("--js-runtimes", "node:" + process.execPath);
  }
  if (fs.existsSync(COOKIES_FILE)) {
    args.push("--cookies", COOKIES_FILE);
  }

  args.push(
    "--no-update",
    "--retries", "3",
    "--fragment-retries", "5",
    "--downloader-args", "ffmpeg_i:-reconnect 1 -reconnect_at_eof 1 -reconnect_streamed 1 -reconnect_delay_max 5",
    "--download-sections", `*${startStr}-${endStr}`
  );

  if (isAudio) {
    args.push(
      "-x",
      "--audio-format", "mp3",
      "--audio-quality", isLowSpec() ? "6" : "5"
    );
  } else {
    // Pilihan resolusi dinamis (1080p, 720p, 480p, 360p) dengan bitrate tertinggi
    // Memprioritaskan stream segmented HLS (m3u8) agar pemotongan segmen sangat cepat dan bebas 403
    const res = options.resolution || (isLowSpec() ? "480" : "1080");
    args.push(
      "-f",
      `bestvideo[height<=${res}][protocol^=m3u8]+bestaudio[protocol^=m3u8]/bestvideo[height<=${res}][vcodec^=avc1]+bestaudio[ext=m4a]/bestvideo[height<=${res}]+bestaudio/best[height<=${res}]/best`,
      "--merge-output-format", "mp4"
    );
  }

  args.push(
    "--no-playlist",
    "--no-warnings",
    "--write-info-json",
    "-o", outputTemplate,
    url.trim()
  );

  return new Promise((resolve, reject) => {
    const { proc, isTimedOut } = spawnWithTimeout(bin, args, { timeoutMs: CLIP_TIMEOUT_MS });
    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    proc.on("error", (err) => {
      reject(new Error(`Gagal mengeksekusi engine klip: ${err.message}`));
    });

    proc.on("close", (code) => {
      if (isTimedOut()) {
        return reject(new Error(`Proses pemotongan melebihi batas waktu (${CLIP_TIMEOUT_MS / 60000} menit).`));
      }

      // Cari berkas yang dihasilkan di STORAGE_DIR
      const allFiles = fs.readdirSync(STORAGE_DIR);
      const mediaFiles = allFiles.filter(
        (f) => f.startsWith(tempPrefix) && !f.endsWith(".info.json") && !f.endsWith(".part")
      );

      if (code !== 0 || mediaFiles.length === 0) {
        const errDetail = (stderr || stdout).slice(-400);
        return reject(new Error(`Gagal memotong segmen video: ${errDetail || "Format segmen tidak dapat diekstrak."}`));
      }

      const generatedFileName = mediaFiles[0];
      const generatedFilePath = path.join(STORAGE_DIR, generatedFileName);

      // Baca judul dari info.json jika ada
      const infoJsonPath = path.join(STORAGE_DIR, `${tempPrefix}.info.json`);
      let videoTitle = "Klip YouTube";
      if (fs.existsSync(infoJsonPath)) {
        try {
          const info = JSON.parse(fs.readFileSync(infoJsonPath, "utf8"));
          if (info.title) videoTitle = info.title;
        } catch {
          // ignore
        } finally {
          try { fs.unlinkSync(infoJsonPath); } catch {}
        }
      }

      // Bersihkan karakter aneh pada nama file unduhan
      const safeTitle = videoTitle.replace(/[^a-zA-Z0-9_\-\s]/g, "").slice(0, 50).trim() || "clip";
      const targetExt = isAudio ? "mp3" : "mp4";
      const targetMime = isAudio ? "audio/mp3" : "video/mp4";
      const humanFilename = `${safeTitle}_[${startStr.replace(/:/g, ".")}-${endStr.replace(/:/g, ".")}].${targetExt}`;

      // Daftarkan ke media store tanpa buffer RAM
      const stored = storeExistingFile(generatedFilePath, humanFilename, targetMime);

      resolve({
        success: true,
        title: videoTitle,
        duration: clipDuration,
        durationFormatted: formatSecondsToTime(clipDuration),
        startTime: startStr,
        endTime: endStr,
        downloadUrl: stored.downloadUrl,
        previewUrl: stored.previewUrl,
        filename: stored.filename,
        size: stored.size,
        format: isAudio ? "audio" : "video",
        mimeType: targetMime,
      });
    });
  });
}

module.exports = {
  isValidYoutubeUrl,
  parseTimeToSeconds,
  formatSecondsToTime,
  getVideoMetadata,
  cutYoutubeClip,
};
