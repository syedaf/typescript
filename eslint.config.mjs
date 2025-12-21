import js from '@eslint/js';
import typescriptEslint from 'typescript-eslint';
import nextPlugin from '@next/eslint-plugin-next'; // FIXED: Added missing import
import stylistic from '@stylistic/eslint-plugin'; // FIXED: Added missing import
import eslintPluginReactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default typescriptEslint.config(
  // 1. Base JavaScript Rules
  js.configs.recommended,

  // 2. TypeScript-Specific Rules (Hardest Strictness)
  ...typescriptEslint.configs.strictTypeChecked,
  ...typescriptEslint.configs.stylisticTypeChecked,

  // 3. Register Plugins & Framework Rules
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': eslintPluginReactHooks,
      '@next/next': nextPlugin,
      '@stylistic': stylistic,
    },
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // Pulling in recommended rules from the variables above
      ...eslintPluginReactHooks.configs.recommended.rules,
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,

      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // 🚨 STRICT TYPE ENFORCEMENT
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/typedef': [
        'error',
        {
          variableDeclaration: true,
          parameter: true,
          memberVariableDeclaration: true,
          variableDeclarationIgnoreFunction: true,
        },
      ],

      // 🛠️ GENERAL QUALITY
      'no-console': 'warn',
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'all'],
      'prefer-const': 'error',

      // 💅 STYLISTIC (Formatting)
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/indent': ['error', 2],
      '@stylistic/jsx-quotes': ['error', 'prefer-double'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/brace-style': ['error', '1tbs'],
    },
  },

  // 4. Global Ignores
  {
    ignores: ['.next/**', 'dist/**', 'node_modules/**', '*.js', '*.mjs'],
  },
);