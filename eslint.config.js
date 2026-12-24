import kintoneGlobalConfig from "@cybozu/eslint-config/globals/kintone";
import presetsReactTypescriptPrettier from "@cybozu/eslint-config/presets/react-typescript-prettier";
import eslintPluginPackageJson from "eslint-plugin-package-json";

/** @type {import("eslint").Linter.Config[]} */
export default [
  {
    ignores: ["lib", "dist"],
  },
  ...presetsReactTypescriptPrettier,
  {
    languageOptions: {
      globals: kintoneGlobalConfig,
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },
  eslintPluginPackageJson.configs.recommended,
];
