import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import prettierPlugin from "eslint-plugin-prettier"
import prettierConfig from "eslint-config-prettier"

export default tseslint.config(
	{ ignores: ["dist"] },
	{
		extends: [
			js.configs.recommended,
			...tseslint.configs.recommended,
			prettierConfig, // ← desactiva reglas que chocan con Prettier
		],
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
		plugins: {
			"react-hooks": reactHooks,
			"react-refresh": reactRefresh,
			prettier: prettierPlugin, // ← ejecuta Prettier como regla de ESLint
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			"prettier/prettier": "warn", // ← muestra errores de formato como warnings
			"@typescript-eslint/no-empty-interface": ["warn", { allowSingleExtends: true }],
			"react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
			"react-hooks/exhaustive-deps": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"no-unused-vars": "off",
			"@typescript-eslint/no-unused-vars": [
				"warn",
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
						"It's okay to use console.log during development, but remember to remove it before committing.",
				},
			],
		},
	}
)
