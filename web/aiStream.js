/**
 * HekaTools - AI Streaming Engine (Server-Sent Events / SSE)
 * Memberikan pengalaman interaksi real-time tanpa jeda tunggu (typewriter streaming).
 */

const axios = require("axios");
const config = require("../config");
const { getHistory, pushTurn } = require("../lib/aiMemory");
const queryCache = require("../lib/queryCache");

/**
 * Mengambil API key Gemini yang valid
 */
function getGeminiApiKey() {
  if (Array.isArray(config.geminiApiKeys) && config.geminiApiKeys.length) {
    const valid = config.geminiApiKeys.filter(Boolean);
    if (valid.length) return valid[Math.floor(Math.random() * valid.length)];
  }
  return config.geminiApiKey || "";
}

/**
 * Kirim event SSE ke client
 */
function sendSseEvent(res, eventName, data) {
  res.write(`event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`);
}

/**
 * Stream jawaban kata per kata (simulated smooth streaming untuk fallback atau query cache)
 */
async function streamTextSmoothly(res, fullText, provider) {
  const words = fullText.split(/(\s+)/); // simpan spasi
  let accumulated = "";

  for (let i = 0; i < words.length; i++) {
    const chunk = words[i];
    accumulated += chunk;
    sendSseEvent(res, "token", { token: chunk, accumulated });

    // Jeda mikro setiap beberapa kata untuk efek typewriter natural
    if (i % 3 === 0) {
      await new Promise((r) => setTimeout(r, 15));
    }
  }

  sendSseEvent(res, "done", {
    done: true,
    answer: fullText,
    provider,
  });
  res.end();
}

/**
 * Stream langsung dari Google Gemini API via SSE
 */
async function streamGeminiNative(res, sessionKey, prompt, systemPrompt, model) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error("API key Gemini belum dikonfigurasi di config.js");
  }

  const activeModel = model || config.geminiModel || "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:streamGenerateContent?alt=sse`;

  const history = getHistory(sessionKey);
  const contents = [...history, { role: "user", parts: [{ text: prompt }] }];

  const response = await axios({
    method: "POST",
    url,
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    data: {
      contents,
      systemInstruction: { parts: [{ text: systemPrompt }] },
    },
    responseType: "stream",
    timeout: 60000,
  });

  let fullAnswer = "";
  let buffer = "";

  return new Promise((resolve, reject) => {
    response.data.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split("\n");
      buffer = lines.pop(); // simpan sisa baris yang belum selesai

      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith("data:")) {
          const jsonStr = trimmed.slice(5).trim();
          if (!jsonStr) continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const token = parsed.candidates?.[0]?.content?.parts?.[0]?.text || "";
            if (token) {
              fullAnswer += token;
              sendSseEvent(res, "token", { token, accumulated: fullAnswer });
            }
          } catch (e) {
            // Abaikan chunk non-JSON
          }
        }
      }
    });

    response.data.on("end", () => {
      if (fullAnswer) {
        pushTurn(
          sessionKey,
          { role: "user", parts: [{ text: prompt }] },
          { role: "model", parts: [{ text: fullAnswer }] }
        );
        queryCache.set(`gemini:${activeModel}`, prompt, fullAnswer);
      }

      sendSseEvent(res, "done", {
        done: true,
        answer: fullAnswer,
        provider: `gemini:${activeModel}`,
      });
      res.end();
      resolve(fullAnswer);
    });

    response.data.on("error", (err) => {
      reject(err);
    });
  });
}

module.exports = {
  sendSseEvent,
  streamTextSmoothly,
  streamGeminiNative,
};
