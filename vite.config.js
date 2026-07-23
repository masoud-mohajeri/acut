import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Actions supplies this as '/REPOSITORY_NAME/' for project pages.
  // Leave it unset for local development, a custom domain, or username.github.io.
  base: process.env.VITE_BASE_PATH || "/",
});
