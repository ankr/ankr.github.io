import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        coverage: {
            include: ["src/**/*.ts"],
            exclude: ["src/**/*.test.ts", "src/test-setup.ts"],
            reporter: ["text"],
            all: true,
            thresholds: {
                lines: 100,
                functions: 100,
                branches: 100,
                statements: 100,
            },
        },
        environment: "jsdom",
        setupFiles: ["src/test-setup.ts"],
        globals: true,
        reporters: ["default"],
        watch: false,
    },
});
