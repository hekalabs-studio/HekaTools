/**
 * HekaTools - Media Store & Streaming Engine
 * Menggantikan payload raksasa Base64 dengan direct streaming & temporary download link.
 * Mencegah lonjakan RAM (OOM) dan mendukung HTTP 206 Range Request untuk pemutar video/audio.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// Direktori sementara untuk berkas hasil unduhan & konversi
const STORAGE_DIR = path.join(__dirname, "..", "tmp", "web_media");
if (!fs.existsSync(STORAGE_DIR)) {
  fs.mkdirSync(STORAGE_DIR, { recursive: true });
}

// TTL Berkas: 15 Menit sebelum dihapus otomatis dari disk
const FILE_TTL_MS = 15 * 60 * 1000;
const mediaRegistry = new Map(); // fileId -> { filePath, filename, mimeType, createdAt, size }

// Rutinitas pembersihan berkas kadaluarsa setiap 3 menit
setInterval(() => {
  const now = Date.now();
  for (const [fileId, meta] of mediaRegistry.entries()) {
    if (now - meta.createdAt > FILE_TTL_MS) {
      mediaRegistry.delete(fileId);
      if (fs.existsSync(meta.filePath)) {
        try {
          fs.unlinkSync(meta.filePath);
        } catch (e) {
          // ignore
        }
      }
    }
  }
}, 3 * 60 * 1000).unref();

/**
 * Menyimpan buffer ke berkas sementara di disk dan meregistrasikan ID unik
 * @param {Buffer} buffer
 * @param {string} filename
 * @param {string} mimeType
 * @returns {{ fileId: string, downloadUrl: string, previewUrl: string, size: number, filename: string, mimeType: string }}
 */
function storeMediaBuffer(buffer, filename = "media", mimeType = "application/octet-stream") {
  const fileId = crypto.randomBytes(16).toString("hex");
  const ext = path.extname(filename) || "";
  const safeFilename = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, "_");
  const diskFilename = `${fileId}${ext}`;
  const diskPath = path.join(STORAGE_DIR, diskFilename);

  fs.writeFileSync(diskPath, buffer);

  const meta = {
    fileId,
    filePath: diskPath,
    filename: safeFilename,
    mimeType,
    createdAt: Date.now(),
    size: buffer.length,
  };

  mediaRegistry.set(fileId, meta);

  return {
    fileId,
    downloadUrl: `/api/download/file/${fileId}`,
    previewUrl: `/api/download/file/${fileId}?preview=1`,
    size: buffer.length,
    filename: safeFilename,
    mimeType,
  };
}

/**
 * Mendaftarkan berkas yang sudah ada di disk ke dalam media store tanpa re-buffering di RAM
 * @param {string} sourceFilePath
 * @param {string} filename
 * @param {string} mimeType
 * @returns {{ fileId: string, downloadUrl: string, previewUrl: string, size: number, filename: string, mimeType: string }}
 */
function storeExistingFile(sourceFilePath, filename = "media", mimeType = "application/octet-stream") {
  const fileId = crypto.randomBytes(16).toString("hex");
  const ext = path.extname(filename) || path.extname(sourceFilePath) || "";
  const safeFilename = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, "_");
  const diskFilename = `${fileId}${ext}`;
  const diskPath = path.join(STORAGE_DIR, diskFilename);

  if (sourceFilePath !== diskPath) {
    try {
      fs.renameSync(sourceFilePath, diskPath);
    } catch {
      // Fallback jika beda volume atau drive
      fs.copyFileSync(sourceFilePath, diskPath);
      try { fs.unlinkSync(sourceFilePath); } catch (e) {}
    }
  }

  const stat = fs.statSync(diskPath);
  const meta = {
    fileId,
    filePath: diskPath,
    filename: safeFilename,
    mimeType,
    createdAt: Date.now(),
    size: stat.size,
  };

  mediaRegistry.set(fileId, meta);

  return {
    fileId,
    downloadUrl: `/api/download/file/${fileId}`,
    previewUrl: `/api/download/file/${fileId}?preview=1`,
    size: stat.size,
    filename: safeFilename,
    mimeType,
  };
}

/**
 * Melayani berkas dengan streaming dan dukungan HTTP 206 Range (Video / Audio seekable)
 * @param {import('http').IncomingMessage} req
 * @param {import('http').ServerResponse} res
 * @param {string} fileId
 * @param {boolean} isPreview
 */
function serveMediaStream(req, res, fileId, isPreview = false) {
  const meta = mediaRegistry.get(fileId);

  if (!meta || !fs.existsSync(meta.filePath)) {
    res.writeHead(404, {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    });
    return res.end(
      JSON.stringify({
        success: false,
        error: "Berkas tidak ditemukan atau telah kadaluarsa (melewati batas 15 menit).",
      })
    );
  }

  const stat = fs.statSync(meta.filePath);
  const fileSize = stat.size;
  const range = req.headers.range;

  const disposition = isPreview
    ? `inline; filename="${encodeURIComponent(meta.filename)}"`
    : `attachment; filename="${encodeURIComponent(meta.filename)}"`;

  // Dukungan HTTP 206 Partial Content (Streaming Range Request)
  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    if (start >= fileSize) {
      res.writeHead(416, {
        "Content-Range": `bytes */${fileSize}`,
        "Access-Control-Allow-Origin": "*",
      });
      return res.end();
    }

    const chunksize = end - start + 1;
    const fileStream = fs.createReadStream(meta.filePath, { start, end });

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunksize,
      "Content-Type": meta.mimeType,
      "Content-Disposition": disposition,
      "Access-Control-Allow-Origin": "*",
    });

    fileStream.pipe(res);
  } else {
    // Pengiriman Streaming Lengkap (200 OK)
    res.writeHead(200, {
      "Content-Length": fileSize,
      "Content-Type": meta.mimeType,
      "Content-Disposition": disposition,
      "Accept-Ranges": "bytes",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    });

    fs.createReadStream(meta.filePath).pipe(res);
  }
}

module.exports = {
  storeMediaBuffer,
  storeExistingFile,
  serveMediaStream,
  mediaRegistry,
  STORAGE_DIR,
};
