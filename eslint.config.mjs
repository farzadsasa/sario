/**
 * eslint.config.mjs — ESLint flat config (ESLint v9+).
 *
 * Extends Next.js recommended rule sets:
 *   - core-web-vitals : performance & accessibility rules on top of eslint-config-next
 *   - typescript      : TypeScript-specific lint rules
 *
 * globalIgnores explicitly lists build artefacts so ESLint
 * never lints generated files.
 */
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
]);

export default eslintConfig;
