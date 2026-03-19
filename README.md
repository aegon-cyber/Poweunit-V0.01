# F1 Community News (Vue3 + Supabase)

一个可以在线发布新闻的 Vue3 新闻站。前端部署在 GitHub Pages，新闻内容在 Supabase Dashboard 中维护。

## 1. 本地启动

```bash
npm install
cp .env.example .env
```

在 `.env` 填写：

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SUPABASE_NEWS_BUCKET=news-images
```

然后运行：

```bash
npm run dev
```

## 2. Supabase 初始化

1. 打开 Supabase SQL Editor。
2. 运行 [supabase/news_schema.sql](supabase/news_schema.sql)。
3. 在 `Storage > news-images` 上传封面图。
4. 在 `Table Editor > news` 新增新闻记录，`cover_image_path` 只填路径（例如 `2026/race1.jpg`）。

## 3. 页面结构

- 首页：拉取已发布新闻（`published_at <= now()`），`is_hero=true` 优先作为焦点图，否则使用最新一条。
- 详情页：按 `slug` 查询单篇已发布新闻。
- 路由：Hash 模式，适配 GitHub Pages 刷新不 404。

## 4. GitHub Pages 自动发布

项目已包含工作流 [deploy.yml](.github/workflows/deploy.yml)：

1. 在 GitHub 仓库 `Settings > Secrets and variables > Actions` 添加：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
2. 在仓库 `Settings > Pages` 选择 `GitHub Actions` 作为 source。
3. push 到 `main` 或 `master` 后自动构建并发布。

## 5. 内容运营流程

日常更新只需要在 Supabase Dashboard：

1. 上传图片到 `news-images` bucket。
2. 在 `news` 表新增/编辑文章。
3. 前端会在用户访问时读取最新数据，不需要重新发版。
