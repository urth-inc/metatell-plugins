import { createHash } from "node:crypto";
import path from "node:path";
import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins, loadEnv } from "vite-plus";

import pkg from "./package.json";

const versionId = process.env.VERSION_ID || "external_api_auth";

const rawPublicPath = process.env.MF_PUBLIC_PATH || process.env.PUBLIC_PATH || "";
const publicPath = rawPublicPath ? rawPublicPath.replace(/\/?$/, "/") : "auto";

/**
 * webpack の css-loader (localIdentName + localIdentHashSalt) と同じ命名規則。
 * VERSION_ID をソルトに含めることで、ホスト上で他プラグインとクラス名が衝突しない。
 */
const generateScopedName = (name: string, filename: string) => {
  const file = path
    .basename(filename)
    .replace(/\.\w+$/, "")
    .replace(/\./g, "-");
  const hash = createHash("sha256")
    .update(`${versionId}:${filename}:${name}`)
    .digest("base64")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 5);
  return `${file}__${name}__${hash}`;
};

export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, import.meta.dirname, "METATELL_");
  const clientId = env.METATELL_CLIENT_ID?.trim();
  const externalApiBaseUrl = env.METATELL_EXTERNAL_API_BASE_URL?.trim();

  return {
    define: {
      "import.meta.env.METATELL_CLIENT_ID": JSON.stringify(clientId ?? ""),
      "import.meta.env.METATELL_EXTERNAL_API_BASE_URL": JSON.stringify(externalApiBaseUrl ?? ""),
    },
    fmt: {
      ignorePatterns: ["dist/**"],
    },
    lint: {
      ignorePatterns: ["dist/**"],
      jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
      rules: {
        "vite-plus/prefer-vite-plus-imports": "error",
      },
      options: {
        typeAware: true,
        typeCheck: true,
      },
    },
    base: command === "build" ? "./" : "/",
    plugins: lazyPlugins(() => {
      if (!isPreview && !clientId) {
        throw new Error(
          "METATELL_CLIENT_ID is required. Copy .env.example to .env or set METATELL_CLIENT_ID.",
        );
      }

      return [
        react(),
        federation({
          name: versionId,
          filename: "remoteEntry.js",
          manifest: true,
          dts: false,
          publicPath,
          exposes: {
            "./CustomOverlay": "./src/components/CustomOverlay",
          },
          shared: {
            react: {
              singleton: true,
              requiredVersion: pkg.dependencies["react"],
            },
            "react-dom": {
              singleton: true,
              requiredVersion: pkg.dependencies["react-dom"],
            },
          },
        }),
      ];
    }),
    css: {
      modules: {
        localsConvention: "camelCase",
        generateScopedName,
      },
    },
    build: {
      target: "esnext",
      outDir: "dist",
      emptyOutDir: true,
    },
    server: {
      port: 3004,
      strictPort: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },
  };
});
