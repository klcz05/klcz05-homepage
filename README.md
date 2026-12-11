# klcz05 作品集

klcz05 的视频作品集网站，TS + Vite

## 本地开发

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出到 dist/
```

## 添加作品

作品、分类和个人信息都在 `src/works.ts` 里改。

1. 在 `categories` 里写好分类，按钮会按这个顺序显示。
2. 在 `works` 里给每个视频加一条，`tags` 填它属于哪些分类，可以填多个。
3. B 站视频填 `bvid`（BV 号）。其他视频填 `src`，可以是外链，也可以是放在 `public/videos/` 里的文件。
4. 封面填在 `poster`，图片放进 `public/posters/`，也可以填外链。自己的视频不填封面时会取视频开头的画面；B 站视频一定要填，可以直接用 B 站的封面链接。

名字、简介和联系方式在同一个文件的 `profile` 里。

自己托管的视频最好转成 H.264 + AAC 的 MP4，加上 `faststart` 才能在网页里边下边播：

```bash
ffmpeg -i input.mov -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart output.mp4
```
