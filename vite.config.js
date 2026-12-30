import { defineConfig } from "vite";
import { resolve } from "node:path";

const root = import.meta.dirname;

// Multi-page app: every top-level .html file is a build entry.
export default defineConfig({
  // Expose the dev server on the LAN so it can be opened on a phone
  // (same Wi-Fi). Vite prints a "Network:" URL to use on the device.
  // Honor a PORT env var when the host assigns one; fall back to Vite default.
  server: {
    host: true,
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
    // Rolls HLS streams have no CORS headers; hls.js reads them same-origin
    // (vercel.json has the matching rewrite for production)
    proxy: {
      "/kgnow": {
        target: "https://video.kgnow.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/kgnow/, ""),
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, "index.html"),
        account: resolve(root, "account.html"),
        profile: resolve(root, "profile.html"),
        article: resolve(root, "article-detail.html"),
        karin: resolve(root, "karin-chat.html"),
        laya: resolve(root, "laya-read.html"),
        membership: resolve(root, "membership.html"),
        myvalue: resolve(root, "myvalue.html"),
        myvalueConnect: resolve(root, "myvalue-connect.html"),
        myvalueLogin: resolve(root, "myvalue-login.html"),
        myvalueRegister: resolve(root, "myvalue-register.html"),
        myvalueBerhasil: resolve(root, "myvalue-berhasil.html"),
        riwayat: resolve(root, "riwayat.html"),
        disimpan: resolve(root, "disimpan.html"),
        disukai: resolve(root, "disukai.html"),
        kompasplus: resolve(root, "kompasplus.html"),
        checkout: resolve(root, "checkout.html"),
        originalIndex: resolve(root, "original-index.html"),
        originalDetail: resolve(root, "original-detail.html"),
        originalReader: resolve(root, "original-reader.html"),
      },
    },
  },
});
