import { defineConfig } from 'vitest/config'
import { sourceAlias } from './tooling/paths.ts'

export default defineConfig({
  resolve: { alias: sourceAlias },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
  },
})
