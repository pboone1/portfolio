import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
/** Use URL resolution so `src` is correct even when the project path has spaces. */
const srcDir = fileURLToPath(new URL("./src", import.meta.url));
const srcDirPosix = srcDir.replace(/\\/g, "/");

function figmaAssetResolver() {
  return {
    name: "figma-asset-resolver",
    resolveId(id: string) {
      if (id.startsWith("figma:asset/")) {
        const filename = id.replace("figma:asset/", "");
        return path.join(srcDir, "assets", filename);
      }
      return undefined;
    },
  };
}

export default defineConfig({
  // Relative asset URLs so `dist/index.html` works from disk and on nested hosts.
  base: "./",
  plugins: [figmaAssetResolver(), react(), tailwindcss()],
  resolve: {
    alias: [
      // `@/…` imports (explicit pattern — more reliable than a bare `"@"` key in some setups)
      { find: /^@\//, replacement: `${srcDirPosix}/` },
      { find: /^@$/, replacement: srcDirPosix },
    ],
  },
  assetsInclude: ["**/*.svg", "**/*.csv"],
});
