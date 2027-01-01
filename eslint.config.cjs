const globals = require("globals");

module.exports = [
    {
        ignores: ["node_modules/**", ".serverless/**", "coverage/**"]
    },
    {
        files: ["**/*.js", "**/*.cjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",
            globals: {
                ...globals.node,
                ...globals.jest
            }
        },
        rules: {
            "no-unused-vars": "error",
            "no-undef": "error",
            "no-var": "error",
            "prefer-const": "error",
            "eqeqeq": "error"
        }
    }
];