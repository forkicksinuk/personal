# skyler-blog

[forkicks.fun](https://forkicks.fun) 是用 [Astro](https://astro.build/) 构建的静态博客，支持 Markdown、MDX、KaTeX 公式和代码高亮。

## 本地运行

```bash
bun install
bun run dev
```

## 写新文章

在 `src/content/blog/` 下新建 `.md` 文件。需要嵌入组件时使用 `.mdx`。在文件顶部填写标题和日期，简介可选。

```markdown
---
title: 文章标题
description: 一句话简介（用于 SEO）
created: 2026-11-28
---
```

文件名决定文章地址，发布后保留文件名即可保留链接。显示公式的 `$$` 分隔符各占一行。

## 部署

Cloudflare Pages 连接此仓库，推送到 `main` 后自动发布到 `forkicks.fun`。构建命令为 `bun run build`，产物目录为 `dist`。
