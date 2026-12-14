import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isGitHubPages =
  process.env.GITHUB_PAGES === "true" || process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  base: isGitHubPages ? "/Stakeholder_Translator-Agentic/" : "/",
  plugins: [react()],
  server: {
    port: 5173,
  },
});
