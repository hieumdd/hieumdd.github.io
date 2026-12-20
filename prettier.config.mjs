/** @type {import("prettier").Config & import("prettier-plugin-tailwindcss").PluginOptions & import("@ianvs/prettier-plugin-sort-imports").PluginConfig} */
const config = {
  plugins: ["@ianvs/prettier-plugin-sort-imports", "prettier-plugin-tailwindcss"],
  importOrder: ["<BUILTIN_MODULES>", "<THIRD_PARTY_MODULES>", "", "^[.]"],
  importOrderTypeScriptVersion: "5.0.0",
  tailwindStylesheet: "./src/app/globals.css",
  tailwindFunctions: ["cva", "cx"],
  printWidth: 180,
};

export default config;
