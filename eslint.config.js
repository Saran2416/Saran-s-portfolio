/**
 * ESLint 9 flat config. `next lint` was removed in Next.js 16, so ESLint is
 * invoked directly (`npm run lint` → `eslint .`). eslint-config-next v16
 * exports flat configs, including the TypeScript parser setup for *.ts(x).
 */
module.exports = require('eslint-config-next/core-web-vitals');