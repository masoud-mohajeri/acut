import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // For a GitHub project page, replace '/' with '/YOUR_REPOSITORY_NAME/'.
  // Keep '/' when deploying to a custom domain or username.github.io repository.
  base: "/",
});
