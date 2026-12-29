import { resolve } from "node:path";
import { defineConfig, mergeConfig, normalizePath } from "vite";
import appConfig from "../../vite.config";
import { assetOrigin } from "./asset-origin.mjs";

export default defineConfig((env) =>
  mergeConfig(appConfig(env), {
    server: {
      fs: {
        // Keep production output private without blocking Vite's own dist/client modules.
        deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", `${normalizePath(resolve("dist"))}/**`],
      },
      proxy: {
        "/__l5e/assets-v1/": { target: assetOrigin, changeOrigin: true },
      },
    },
  }),
);
