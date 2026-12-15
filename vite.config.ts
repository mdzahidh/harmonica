/// <reference types="vitest/config" />
import { defineConfig, configDefaults } from 'vitest/config';
// served from https://<user>.github.io/harmonica/
// (the tests leave out .claude/: other sessions' working copies live there)
export default defineConfig({ base: './', test: { exclude: [...configDefaults.exclude, '.claude/**'] } });
