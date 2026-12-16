import {defineConfig} from "vitest/config";

const subpackage = (name: string) => ({
    test: {
        name,
        include: [`packages/${name}/test/**/*.test.ts`],
        environment: "node",
    },
});

export default defineConfig({
    test: {
        projects: [
            subpackage("core"),
            subpackage("parser-antlr"),
            subpackage("suffix-array"),
            {
                test: {
                    name: "integration",
                    include: ["test/**/*.test.ts"],
                    environment: "node",
                },
            },
        ],
        coverage: {
            provider: "v8",
            include: ["packages/*/src/**/*.ts"],
            exclude: ["**/*.d.ts", "**/types.ts", "**/generated/**"],
            reporter: ["text", "lcov", "json-summary"],
        },
    },
});