var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_node_http = __toESM(require("node:http"), 1);
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
function resolvePort() {
  if (process.env.PORT) {
    const parsed = Number.parseInt(process.env.PORT, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      return parsed;
    }
  }
  const portFlagIndex = process.argv.indexOf("--port");
  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const parsedFlag = Number.parseInt(process.argv[portFlagIndex + 1], 10);
    if (!Number.isNaN(parsedFlag) && parsedFlag > 0) {
      return parsedFlag;
    }
  }
  return 3e3;
}
var PORT = resolvePort();
var HOST = "0.0.0.0";
function loadLocalEnv() {
  try {
    const envPath = import_node_path.default.resolve(process.cwd(), ".env");
    if (!import_node_fs.default.existsSync(envPath)) return;
    const content = import_node_fs.default.readFileSync(envPath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, "");
      if (key && process.env[key] === void 0) {
        process.env[key] = val;
      }
    }
  } catch {
  }
}
loadLocalEnv();
var MIME_TYPES = /* @__PURE__ */ new Map([
  [".html", "text/html; charset=utf-8"],
  [".htm", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".gif", "image/gif"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".ttf", "font/ttf"],
  [".otf", "font/otf"],
  [".wav", "audio/wav"],
  [".mp3", "audio/mpeg"],
  [".mp4", "video/mp4"],
  [".webm", "video/webm"],
  [".wasm", "application/wasm"],
  [".pdf", "application/pdf"],
  [".zip", "application/zip"]
]);
function resolveDistDir() {
  const candidates = [
    import_node_path.default.resolve(process.cwd(), "dist"),
    import_node_path.default.resolve(process.cwd())
  ];
  for (const dir of candidates) {
    if (import_node_fs.default.existsSync(import_node_path.default.join(dir, "index.html")) && import_node_fs.default.existsSync(import_node_path.default.join(dir, "assets"))) {
      return dir;
    }
  }
  for (const dir of candidates) {
    if (import_node_fs.default.existsSync(import_node_path.default.join(dir, "index.html"))) {
      return dir;
    }
  }
  return import_node_path.default.resolve(process.cwd(), "dist");
}
var DIST_DIR = resolveDistDir();
var ttsAudioCache = /* @__PURE__ */ new Map();
function sendJson(res = import_node_http.default.ServerResponse.prototype, statusCode = 200, payload = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store"
  });
  res.end(body);
}
function readRawBody(req = import_node_http.default.IncomingMessage.prototype) {
  return new Promise((resolve, reject) => {
    const chunks = [Buffer.alloc(0)];
    chunks.length = 0;
    let totalBytes = 0;
    req.on("data", (chunk = Buffer.alloc(0)) => {
      totalBytes += chunk.length;
      if (totalBytes > 10 * 1024 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", reject);
  });
}
async function handleTtsRequest(req = import_node_http.default.IncomingMessage.prototype, res = import_node_http.default.ServerResponse.prototype) {
  try {
    const rawBody = String(await readRawBody(req) || "{}");
    const body = JSON.parse(rawBody);
    const text = body && typeof body.text === "string" ? body.text.trim() : "";
    const voiceName = body && typeof body.voiceName === "string" ? body.voiceName : "Fenrir";
    const voiceStyle = body && typeof body.voiceStyle === "string" ? body.voiceStyle : "Calm, warm, articulate documentary narrator in Greek";
    if (!text) {
      sendJson(res, 400, { error: "Text parameter is required" });
      return;
    }
    const cacheKey = `${voiceName}:${voiceStyle}:${text.slice(0, 150)}:${text.length}`;
    if (ttsAudioCache.has(cacheKey)) {
      sendJson(res, 200, {
        audioBase64: ttsAudioCache.get(cacheKey),
        mimeType: "audio/wav",
        cached: true
      });
      return;
    }
    const apiKey = process.env.GEMINI_API_KEY || process.env.MY_GEMINI_API_KEY;
    if (!apiKey) {
      sendJson(res, 200, {
        fallback: true,
        message: "No GEMINI_API_KEY configured. Falling back to browser speech synthesis."
      });
      return;
    }
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent?key=${encodeURIComponent(apiKey)}`;
    const apiResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "aistudio-build"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text,
                speechMetadata: {
                  speaker: "Narrator",
                  style: voiceStyle
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName }
            }
          }
        }
      })
    });
    if (!apiResponse.ok) {
      sendJson(res, 200, {
        fallback: true,
        message: "Falling back to browser speech synthesis."
      });
      return;
    }
    const data = await apiResponse.json();
    const base64Audio = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].inlineData && data.candidates[0].content.parts[0].inlineData.data;
    if (!base64Audio) {
      sendJson(res, 200, {
        fallback: true,
        message: "No audio data returned by model. Falling back to browser speech."
      });
      return;
    }
    ttsAudioCache.set(cacheKey, base64Audio);
    sendJson(res, 200, {
      audioBase64: base64Audio,
      mimeType: "audio/wav",
      cached: false
    });
  } catch (error) {
    console.error("Gemini TTS generation error:", error);
    const errMsg = error instanceof Error ? error.message : "TTS generation error";
    sendJson(res, 200, {
      fallback: true,
      error: errMsg,
      message: "Falling back to client-side speech synthesis."
    });
  }
}
function serveStaticFile(req = import_node_http.default.IncomingMessage.prototype, res = import_node_http.default.ServerResponse.prototype, filePath = "", statusCode = 200) {
  try {
    const stat = import_node_fs.default.statSync(filePath);
    if (!stat.isFile()) return false;
    const ext = import_node_path.default.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES.get(ext) || "application/octet-stream";
    const cacheControl = ext === ".html" || ext === ".htm" || ext === ".zip" ? "no-cache, no-store, must-revalidate" : "public, max-age=31536000, immutable";
    res.writeHead(
      statusCode,
      ext === ".zip" ? {
        "Content-Type": contentType,
        "Content-Length": stat.size,
        "Cache-Control": cacheControl,
        "Content-Disposition": `attachment; filename="${import_node_path.default.basename(filePath)}"`
      } : {
        "Content-Type": contentType,
        "Content-Length": stat.size,
        "Cache-Control": cacheControl
      }
    );
    if (req.method === "HEAD") {
      res.end();
      return true;
    }
    const stream = import_node_fs.default.createReadStream(filePath);
    stream.on("error", () => {
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      }
      res.end("Internal Server Error");
    });
    stream.pipe(res);
    return true;
  } catch {
    return false;
  }
}
var server = import_node_http.default.createServer(async (req, res) => {
  try {
    const rawUrl = req.url || "/";
    const qIndex = rawUrl.indexOf("?");
    const pathname = decodeURIComponent(qIndex === -1 ? rawUrl : rawUrl.slice(0, qIndex));
    if (pathname === "/api/health") {
      sendJson(res, 200, {
        status: "ok",
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        port: PORT,
        host: HOST,
        hasGeminiKey: Boolean(process.env.GEMINI_API_KEY || process.env.MY_GEMINI_API_KEY),
        model: "gemini-3.8-flash-tts"
      });
      return;
    }
    if (pathname === "/healthz" || pathname === "/_health") {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("OK");
      return;
    }
    if (pathname === "/api/tts" && req.method === "POST") {
      await handleTtsRequest(req, res);
      return;
    }
    const safeRelPath = pathname.replace(/^\/+/, "");
    const candidatePath = import_node_path.default.resolve(DIST_DIR, safeRelPath);
    if (candidatePath.startsWith(DIST_DIR) && safeRelPath && serveStaticFile(req, res, candidatePath)) {
      return;
    }
    if (safeRelPath && import_node_path.default.extname(safeRelPath) && !safeRelPath.endsWith(".html")) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const indexPath = import_node_path.default.join(DIST_DIR, "index.html");
    if (serveStaticFile(req, res, indexPath, 200)) {
      return;
    }
    const fallbackHtml = `<!doctype html>
<html lang="el">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lumina: \u0397 \u0399\u03C3\u03C4\u03BF\u03C1\u03AF\u03B1 & \u03A4\u03AD\u03C7\u03BD\u03B7 \u03C4\u03B7\u03C2 \u03A6\u03C9\u03C4\u03BF\u03B3\u03C1\u03B1\u03C6\u03AF\u03B1\u03C2</title>
  </head>
  <body style="font-family:system-ui;background:#0c0a09;color:#f5f5f4;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;text-align:center;">
    <div>
      <h1>Lumina: \u03A6\u03C9\u03C2 & \u03A3\u03BA\u03B9\u03AC</h1>
      <p>Server listening on ${HOST}:${PORT}</p>
    </div>
  </body>
</html>`;
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": Buffer.byteLength(fallbackHtml)
    });
    res.end(fallbackHtml);
  } catch (err) {
    console.error("Request error:", err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    }
    res.end("Internal Server Error");
  }
});
server.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
server.on("error", (err) => {
  console.error(`Fatal server error on ${HOST}:${PORT}:`, err);
  process.exit(1);
});
function shutdown(signal = "SIGTERM") {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
