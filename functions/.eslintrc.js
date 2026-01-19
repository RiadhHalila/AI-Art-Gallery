// Dans functions/.eslintrc.js

module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
  },
  extends: ["eslint:recommended", "google"],
  rules: {
    quotes: ["error", "double"],
  },
  parserOptions: {
    // Required for top-level await
    ecmaVersion: 2020,
  },
};
