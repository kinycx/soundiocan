import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import ts from 'typescript-eslint'
import vueParser from 'vue-eslint-parser'

export default [
  // Base ESLint recommended rules
  js.configs.recommended,
  
  // Vue recommended rules
  ...vue.configs['flat/recommended'],
  
  // TypeScript recommended rules
  ...ts.configs.recommended,
  
  {
    files: ['**/*.{js,mjs,cjs,ts,vue}'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: ts.parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      globals: {
        // Browser globals
        window: 'readonly',
        document: 'readonly',
        console: 'readonly',
        // Node.js globals for config files
        process: 'readonly',
        // TypeScript globals
        HTMLAudioElement: 'readonly',
        Event: 'readonly',
      },
    },
    rules: {
      // Vue specific rules
      'vue/multi-word-component-names': 'off',
      'vue/no-unused-vars': 'error',
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
      'vue/html-self-closing': 'off', // Too strict for this project
      'vue/max-attributes-per-line': 'off', // Too strict for this project
      'vue/singleline-html-element-content-newline': 'off', // Too strict
      'vue/attributes-order': 'off', // Too strict for this project
      'vue/v-on-style': 'off', // Allow both @ and v-on:
      'vue/require-default-prop': 'off', // Allow optional props without defaults
      
      // TypeScript rules
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-unused-expressions': 'off', // Allow ternary expressions
      
      // General rules
      'no-console': 'warn',
      'no-debugger': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      
      // Code style
      'indent': ['error', 2],
      'quotes': ['error', 'single'],
      'semi': ['error', 'never'],
      'comma-dangle': ['error', 'always-multiline'],
    },
  },
  
  {
    files: ['**/*.vue'],
    rules: {
      'indent': 'off', // Disabled for Vue files as it conflicts with template indentation
    },
  },
  
  // Ignore patterns
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      '*.d.ts',
    ],
  },
]
