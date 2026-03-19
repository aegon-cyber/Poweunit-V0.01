import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const githubPagesBase = repositoryName ? `/${repositoryName}/` : "/";
const base = process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS === "true" ? githubPagesBase : "/");

export default defineConfig({
  plugins: [vue()],
  base,
});
