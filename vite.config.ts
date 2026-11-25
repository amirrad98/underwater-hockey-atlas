import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { offlinePlugin } from "./scripts/offline-plugin";
export default defineConfig({
  plugins: [react(), offlinePlugin()],
  build: { manifest: true },
  base: "/underwater-hockey-atlas/",
});
