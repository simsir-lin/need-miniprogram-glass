/*
 * Eslint config file
 * Documentation: https://eslint.org/docs/user-guide/configuring/
 * Install the Eslint extension before using this feature.
 */
module.exports = {
  root: true,
  env: {
    es6: true,
    node: true
  },
  globals: {
    wx: true,
    App: true,
    Page: true,
    getCurrentPages: true,
    getTabBar: true,
    getApp: true,
    Component: true,
    requirePlugin: true,
    requireMiniProgram: true,
    Behavior: true
  },
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'plugin:promise/recommended'],
  parserOptions: {
    ecmaVersion: 2018,
    sourceType: 'module'
  },
  rules: {
    'no-console': 'warn',
    semi: 0,
    camelcase: 0,
    '@typescript-eslint/member-delimiter-style': 0,
    '@typescript-eslint/interface-name-prefix': 0,
    '@typescript-eslint/no-var-requires': ['off'], // 忽略不允许使用require来引入模块的规则
    '@typescript-eslint/triple-slash-reference': ['off'],
    '@typescript-eslint/explicit-function-return-type': 'off', // 不用显示声明返回值
    '@typescript-eslint/no-explicit-any': 'warn', // 允许any
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/camelcase': 'off',
    '@typescript-eslint/no-use-before-define': [
      'error',
      {
        functions: false,
        variables: true
      }
    ], // 不强制function一定要声明在前
    'promise/always-return': 0
  }
}
