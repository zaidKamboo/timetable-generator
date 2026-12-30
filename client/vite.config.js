import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import glsl from "vite-plugin-glsl";

// https://vitejs.dev/config/
export default defineConfig({
    resolve: {},
    // assetsInclude: ["**/*.glb"],
    plugins: [react(), glsl()],
    build: { target: "es2020" },
});
