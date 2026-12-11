import { defineConfig } from 'vite';

// 相对路径：无论部署在 user.github.io 还是 user.github.io/repo 都能正常加载
export default defineConfig({
  base: './',
});
