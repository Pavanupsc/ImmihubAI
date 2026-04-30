import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // This codebase contains lots of marketing copy with apostrophes/quotes in JSX.
      "react/no-unescaped-entities": "off",

      // The project uses a few simple "reset state on route/selection change" effects.
      // We accept these patterns here to avoid churn in large existing files.
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
