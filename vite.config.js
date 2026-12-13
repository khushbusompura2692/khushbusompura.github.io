import { copyFileSync, existsSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

function githubPages() {
  return {
    name: "github-pages",
    closeBundle() {
      const index = resolve("dist/index.html")
      if (existsSync(index)) {
        copyFileSync(index, resolve("dist/404.html"))
      }
      writeFileSync(resolve("dist/.nojekyll"), "")
    },
  }
}

const repoBase = "/khushbusompura.github.io/"

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), githubPages()],
  base: command === "build" ? repoBase : "/",
}))
