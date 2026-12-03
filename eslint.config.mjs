import tseslint from "typescript-eslint";
import stylistic from "@stylistic/eslint-plugin";

export default tseslint.config({
  files: ["**/*.ts"],
  extends: [tseslint.configs.strictTypeChecked],
  languageOptions: { parserOptions: { projectService: true } },
  plugins: { "@stylistic": stylistic },
  rules: {
    "@stylistic/semi": ["error", "never"],
    "no-unexpected-multiline": "error",
  },
});
