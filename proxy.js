// proxy.js
import http from "http";
import cors from "cors";
import express from "express";
import { MjpegProxy } from "mjpeg-proxy";

// 👇 Change this to your ESP32-CAM stream URL
const ESP32_STREAM_URL = "http://10.48.102.160:81/stream";

const app = express();

// ✅ Enable CORS for all routes
app.use(cors());

// ✅ Create proxy to ESP32 stream
const proxy = new MjpegProxy(ESP32_STREAM_URL);

// ✅ Route for MJPEG stream
app.get("/stream", (req, res) => {
  console.log(`[+] New viewer connected at ${new Date().toLocaleTimeString()}`);
  proxy.proxyRequest(req, res);
});

// ✅ Serve static files (optional — place index.html here)
app.use(express.static("public"));

// ✅ Start server
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`✅ Proxy running at http://127.0.0.1:${PORT}/stream`);
  console.log(`🔗 Fetching stream from: ${ESP32_STREAM_URL}`);
});
