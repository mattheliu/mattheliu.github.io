# Leon Liu

[工作台](https://mattheliu.github.io/zh/) · [English](https://mattheliu.github.io/) · [博客](https://mattheliu.github.io/blog/) · [RSS](https://mattheliu.github.io/rss.xml)

GitHub Pages 从 `main` 分支的 `docs/` 目录发布静态文件。

- [第 13 张盘 · 以前的我](https://mattheliu.github.io/zh/#jam/past) 可打开 [2025 年的《外星人的地球探索日志》](https://mattheliu.github.io/then/)。这份存档基于 [旧站](https://github.com/mattheliu/leonliuzx.github.io/tree/c4efa07081a6c2a942ff66073db15d5848970a7d)，适配了子路径和减少动态效果的设置。
- [2024 年的技术笔记](https://mattheliu.github.io/blog/) 仍使用原有 `/post/` 文章地址，保留了 [原版目录](https://mattheliu.github.io/blog/original.html)、标签搜索和 GitHub Issues。部分教程配图链接已更新到 [书生·浦语第一期实战营](https://github.com/InternLM/tutorial/tree/f0880ecb002d57ffaf8f96b570014d87ee648e6e)。
- `backup/` 保存了原博客 Markdown 和停用的 Gmeek 工作流。重新启用前请调整其输出目录，避免生成博客时覆盖工作台首页。

## 本地预览

```sh
python3 -m http.server 8000 --directory docs --bind 127.0.0.1
```

在浏览器中打开 [本地工作台](http://127.0.0.1:8000/zh/)。
