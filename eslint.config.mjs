import { fixupConfigRules, fixupPluginRules } from '@eslint/compat';
import stylistic from '@stylistic/eslint-plugin'
import unusedImports from 'eslint-plugin-unused-imports';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import _import from 'eslint-plugin-import';
import globals from 'globals';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default [
  {
    ignores: ['**/node_modules', '**/*.js'],
  },
  ...fixupConfigRules(compat.extends(
    'plugin:react/recommended',
  )),
  eslintConfigPrettier,
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      'unused-imports': unusedImports,
      react: fixupPluginRules(react),
      'react-hooks': fixupPluginRules(reactHooks),
      import: fixupPluginRules(_import),
      '@stylistic': stylistic
    },

    languageOptions: {
      globals: {
        ...globals.node,
      },

      parser: tseslint.parser,
      ecmaVersion: 6,
      sourceType: 'commonjs',

      parserOptions: {
        projectService: true,

        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        version: 'detect',
      },

      'import/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },

      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },

        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },

    rules: {
      '@stylistic/indent': ['warn', 2, {
        SwitchCase: 1,
      }],

      '@stylistic/quotes': ['warn', 'single'],
      '@stylistic/arrow-parens': ['warn', 'always'],
      '@stylistic/comma-dangle': ['warn', 'never'],
      'no-var': 'error',
      'no-dupe-class-members': 'off',
      'import/prefer-default-export': 'off',
      '@stylistic/implicit-arrow-linebreak': ['warn', 'beside'],

      '@stylistic/newline-per-chained-call': ['warn', {
        ignoreChainWithDepth: 2,
      }],

      '@stylistic/function-call-argument-newline': ['warn', 'consistent'],
      '@stylistic/function-paren-newline': ['warn', 'consistent'],
      '@stylistic/array-element-newline': ['warn', 'consistent'],

      '@stylistic/array-bracket-newline': ['warn', {
        multiline: true,
      }],

      '@stylistic/padding-line-between-statements': ['warn', {
        blankLine: 'always',
        prev: '*',
        next: 'return',
      }],

      '@typescript-eslint/no-use-before-define': ['warn', {
        variables: false,
      }],

      '@stylistic/lines-between-class-members': ['warn', 'always', {
        exceptAfterSingleLine: true,
      }],

      '@typescript-eslint/no-inferrable-types': ['warn', {
        ignoreParameters: true,
      }],

      '@typescript-eslint/explicit-module-boundary-types': ['warn', {
        allowArgumentsExplicitlyTypedAsAny: true,
      }],

      '@typescript-eslint/no-explicit-any': 'off',

      '@typescript-eslint/explicit-member-accessibility': ['warn', {
        accessibility: 'explicit',

        overrides: {
          constructors: 'no-public',
        },
      }],

      '@typescript-eslint/explicit-function-return-type': ['warn', {
        allowExpressions: true,
      }],

      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', {
        vars: 'all',
        varsIgnorePattern: '^_',
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      }],

      '@typescript-eslint/array-type': ['warn', {
        default: 'generic',
        readonly: 'generic',
      }],

      '@typescript-eslint/member-ordering': ['warn', {
        default: [
          'public-static-field',
          'protected-static-field',
          'private-static-field',
          'public-instance-field',
          'protected-instance-field',
          'private-instance-field',
          'public-constructor',
          'protected-constructor',
          'private-constructor',
          'public-static-method',
          'public-instance-method',
          'protected-static-method',
          'protected-instance-method',
          'private-static-method',
          'private-instance-method',
        ],
      }],

      'unused-imports/no-unused-imports': 'warn',

      '@stylistic/jsx-quotes': ['warn', 'prefer-single'],
      'react/no-deprecated': 'off',
      'react/jsx-boolean-value': 'off',

      'react/self-closing-comp': ['warn', {
        component: true,
        html: true,
      }],

      'react/jsx-max-props-per-line': [1, {
        maximum: {
          single: 2,
          multi: 1,
        },
      }],

      '@stylistic/jsx-first-prop-new-line': ['warn', 'multiline'],
      'react/prop-types': 'off',
      'import/no-unresolved': 'warn',

      'import/order': ['warn', {
        groups: [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index',
          'object',
          'type',
        ],

        alphabetize: {
          order: 'asc',
        },
      }],

      'import/no-duplicates': 'warn',
      'import/no-cycle': 'error',
    },
  },
  {
    files: ['**/*actions.ts'],

    rules: {
      '@stylistic/function-call-argument-newline': ['warn', 'always'],

      '@stylistic/function-paren-newline': ['warn', {
        minItems: 1,
      }]
    }
  },
  {
    files: ['**/*selectors.ts'],

    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@stylistic/function-call-argument-newline': ['warn', 'always'],
      '@stylistic/function-paren-newline': ['warn', 'multiline-arguments'],
    }
  }];
