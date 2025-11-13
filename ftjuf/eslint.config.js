import vitest from 'eslint-plugin-vitest';


export default [
  {
    files: ['**/*.test.{js,jsx,ts,tsx}'],
    plugins: {
      vitest,
    },
    languageOptions: {
      globals: vitest.environments.globals.globals,
    },
    rules: {
      ...vitest.configs.recommended.rules,
    },
  },
];
