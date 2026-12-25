# Mica · 个人博客模板

写文章，展示作品，收藏值得再读的资料。中英文界面、深浅主题、文章目录、站内搜索和 RSS 已经接好。内容存放在 Markdown 和 JSON 文件中，克隆后就能在本地运行。

![桌面端首页预览](docs/home.webp)

[浅色文章页](docs/writing.webp) · [手机首页](docs/mobile.webp) · [写作指南](CONTENT_GUIDE.md)

## 用它建站

在 GitHub 仓库顶部选择 **Use this template → Create a new repository**，给自己的博客取一个名字。克隆**你新建的仓库**，在项目根目录执行以下命令。建议使用 Node.js 24，最低版本为 22.18。

```sh
npm ci
npm run dev
```

打开 [localhost:3000](http://localhost:3000)。第一次预览无需配置数据库或申请密钥。点击右上角的 **EN** 查看英文版，页脚可以切换主题，按 ⌘ K 或 Ctrl K 搜索。

## 换成自己的内容

| 要改的内容 | 从这里开始 |
| --- | --- |
| 站名、作者、邮件和 GitHub | [content/profile.json](content/profile.json) |
| 简介、首页关键词、精选顺序、关于页和联系方式文案 | [lib/site-config.ts](lib/site-config.ts) |
| 头像与网站图标 | 替换 [assets/avatar.jpg](assets/avatar.jpg)，然后把 `animatedAvatar` 设为 `false` |
| 文章与阅读笔记 | [content/blog](content/blog) 和 [content/curated](content/curated) |
| 作品与推荐清单 | [content/projects.json](content/projects.json) 和 [content/models.json](content/models.json) |
| 英文内容 | [content/en](content/en)，译文沿用相同的文件名 |
| 文章封面 | [public/ink](public/ink)，没有配图的新文章会使用默认图案 |

先改 `content/profile.json`。例如，下面的设置会让站名显示为「小满的笔记」，文章由「小满」署名。

```json
{
  "name": "小满的笔记",
  "author": "小满",
  "email": "hello@example.org",
  "github": "",
  "animatedAvatar": false
}
```

`author` 留空时使用站名。没有 GitHub 主页时把 `github` 留空，有主页则填写完整的 HTTPS 链接。想保留头像的悬停和触摸动效，可以替换 [三帧 WebP](assets/avatar) 并保留 `animatedAvatar: true`。静态头像请使用正方形 JPG。

在 `lib/site-config.ts` 中改 `SITE_COPY` 和 `ABOUT_CONTENT`，换成自己的介绍和经历。首页与文章页优先展示 `FEATURED_SLUGS` 中列出的文章，设为 `[]` 就会按发布日期选择。作品菜单跟随作品列表自动更新。

从 [写作指南](CONTENT_GUIDE.md) 复制第一篇文章。删除示例时也检查对应的英文内容。公开仓库中的源文件人人可读，请把私人草稿留在仓库外。

## 配置域名与发布

复制 `.env.example` 为 `.env.local`，将 `NEXT_PUBLIC_SITE_URL` 改成你的完整站点地址，例如 `https://notes.example.org`。只填写协议、域名和可选端口。RSS、站点地图和分享链接会读取这个地址。托管平台也要在**构建前**设置同名变量。

```sh
npm run release:check
npm start
```

第一步依次执行内容检查、类型检查、测试和生产构建。第二步在本地启动生产版本。发布时选用支持 Next.js 的托管环境，安装命令用 `npm ci`，构建命令用 `npm run build`。自行托管时运行 `npm start`。更新文章或域名后重新构建。

站点会生成 [RSS](http://localhost:3000/rss.xml)、[站点地图](http://localhost:3000/sitemap.xml) 和 [文本索引](http://localhost:3000/llms.txt)。`DATABASE_URL` 可留空。本地数据库健康检查默认使用 `.data/local.db`，需要可写目录。只读部署环境如需该检查，可在服务端设置 Neon 连接字符串。

## English quick start

Choose **Use this template**, clone your new repository, and run `npm ci` followed by `npm run dev` with Node.js 24. Open [the English preview](http://localhost:3000/?lang=en). Start with [your profile](content/profile.json), edit [the site configuration](lib/site-config.ts) and replace the sample content. Add each Markdown post under `content/blog/` first and its optional translation under `content/en/blog/` with the same filename. Set `NEXT_PUBLIC_SITE_URL` before building and run `npm run release:check`.

## License

[MIT](LICENSE) · Dependencies retain their own licenses.
