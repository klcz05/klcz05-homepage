# klcz05 作品集

纯前端 TypeScript + Vite，无框架。毛玻璃浅色风格，自带视频播放器。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出到 dist/
```

## 添加作品

1. 视频放进 `public/videos/`（也可以直接用外链），封面（可选）放进 `public/posters/`
2. 分类在 `src/works.ts` 的 `categories` 里定义
3. 在 `works` 数组里加一条：`src` 填视频地址，`poster` 填封面，`tags` 填所属分类
4. 个人信息（名字、简介、联系方式）也在 `src/works.ts` 的 `profile` 里改

视频建议用 H.264 + AAC 的 MP4，并加 `faststart` 让网页边下边播：

```bash
ffmpeg -i input.mov -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart output.mp4
```

## 部署到 GitHub Pages

1. 新建仓库并推送到 `main` 分支
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**
3. 每次 push 会自动构建并发布（见 `.github/workflows/deploy.yml`）

### 视频托管的限制

- GitHub 单个文件不能超过 **100 MB**，Pages 站点总大小建议 **1 GB** 以内，每月流量软上限约 100 GB
- **不能用 Git LFS**：Pages 不会提供 LFS 文件的真实内容
- 视频太大或太多时，可以把视频放到对象存储（Cloudflare R2、阿里云 OSS 等），`src` 直接填外链即可

## 播放器快捷键

空格 / K 播放暂停 · ← → 快退快进 5 秒 · ↑ ↓ 音量 · M 静音 · F 全屏 · Esc 关闭
