import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // ← Добавляем импорт Tailwind

const host = process.env.TAURI_DEV_HOST;

export default defineConfig(async () => ({
    plugins: [
        react(),
        tailwindcss(), // ← Инициализируем плагин
    ],
    clearScreen: false,
    server: {
        port: 1420,
        strictPort: true,
        // Сохраняем твою логику для Tauri: host из env или false
        host: host || false,
        hmr: host
            ? {
                protocol: "ws",
                host,
                port: 1421,
            }
            : undefined,
        watch: {
            ignored: ["**/src-tauri/**"],
        },
    },
}));