import tseslintPlugin from '@typescript-eslint/eslint-plugin'
import tseslintParser from '@typescript-eslint/parser'
import promisePlugin from 'eslint-plugin-promise'

export default [
  {
    ignores: ['node_modules/**', 'miniprogram_dist/**', 'miniprogram/miniprogram_npm/**']
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parser: tseslintParser,
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        wx: 'readonly',
        App: 'readonly',
        Page: 'readonly',
        getCurrentPages: 'readonly',
        getTabBar: 'readonly',
        getApp: 'readonly',
        Component: 'readonly',
        requirePlugin: 'readonly',
        requireMiniProgram: 'readonly',
        Behavior: 'readonly',
        console: 'readonly',
        module: 'readonly',
        require: 'readonly',
        process: 'readonly'
      }
    },
    plugins: {
      '@typescript-eslint': tseslintPlugin,
      promise: promisePlugin
    },
    rules: {
      ...tseslintPlugin.configs.recommended.rules,
      ...promisePlugin.configs['flat/recommended'].rules,
      'no-console': 'warn',
      semi: 'off',
      camelcase: 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-use-before-define': [
        'error',
        {
          functions: false,
          variables: true
        }
      ],
      'promise/always-return': 'off'
    }
  }
]
