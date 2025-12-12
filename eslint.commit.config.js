import baseConfig from "./eslint.config.js"

export default [
	{ ignores: ["server"] },
	...baseConfig,
	{
		rules: {
			"no-restricted-syntax": [
				"error",
				{
					selector:
						"CallExpression[callee.object.name='console'][callee.property.name='log']",
					message:
						"Unexpected console.log usage. Please remove all console.log statements.",
				},
			],
		},
	},
]
