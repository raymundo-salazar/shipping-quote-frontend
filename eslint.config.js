import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
	globalIgnores(["dist"]),
	{
		extends: [js.configs.recommended, tseslint.configs.recommended],
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
		plugins: {
			"react-hooks": reactHooks,
			"react-refresh": reactRefresh,
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			"@typescript-eslint/no-empty-interface": ["warn", { allowSingleExtends: true }],
			"react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
			"react-hooks/exhaustive-deps": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"no-unused-vars": "off",
			"@typescript-eslint/no-unused-vars": [
				"warn", // or "error"
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					caughtErrorsIgnorePattern: "^_",
				},
			],
			"no-restricted-syntax": [
				"warn",
				{
					selector:
						"CallExpression[callee.object.name='console'][callee.property.name='log']",
					message:
						"It’s okay to use console.log during development, but remember to remove it before committing.",
				},
			],
		},
	},
])
