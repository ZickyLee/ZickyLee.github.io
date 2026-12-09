# Ziqi Li · Academic Homepage

李子琪的学术主页，纯静态站点（单页 HTML + 原生 CSS/JS，无构建步骤），通过 GitHub Pages 发布。

- 线上地址：<https://zickylee.github.io>
- 源码仓库：<https://github.com/ZickyLee/ZickyLee.github.io>

## 目录结构

```
index.html        # 全部内容与样式（内联 <style>）
src/main.js       # 复制邮箱 / 复制引用（BibTeX 风格引用）的交互
assets/portrait.jpg  # 头像
.nojekyll         # 关闭 Jekyll 处理，按原样发布静态文件
```

## 本地预览

直接双击 `index.html`，或在目录下起一个静态服务器：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 修改后发布

```bash
cd "~/Desktop/李子琪·学术主页"
git add -A && git commit -m "update homepage"
git push
```

推送后 30–60 秒内自动重新发布，无需其他操作。

## 内容在哪里改

| 想改的东西 | 位置 |
| --- | --- |
| 姓名、副标题 | `index.html` 中 `.hero-name` / `.hero-subtitle` |
| 教育经历卡片 | `index.html` 中 `.quick-info` 里的两个 `.info-card` |
| 邮箱 | 出现 `zickylee@163.com` 的三处 + `src/main.js` 的复制逻辑 |
| 个人简介、兴趣标签 | `.bio` 内的 `.intro-copy` / `.interests` |
| 论文条目 | `index.html` 的 `<article class="publication">` |
| 引用文本 | `src/main.js` 里的 `citation` 常量 |
| 配色 | `index.html` 顶部 `:root` 变量（`--pink` / `--moss` / `--paper` / `--ink`） |
