# 我的博客

这是一个纯静态博客：只有 HTML 和 CSS（只有搜索页带一个小脚本），没有外部依赖，不联网也能看。
所有链接都是相对路径，所以整个文件夹可以放在任何位置、任何子目录、任何网站空间。

## 直接打开

双击 `index.html`。

## 部署到 GitHub Pages

1. 新建一个仓库，把这个文件夹里的**所有文件**上传上去（保持目录结构，注意别漏掉 `.nojekyll`）。
2. 仓库页面 → Settings → Pages → Build and deployment → Source 选 **Deploy from a branch**，
   分支选 `main`、目录选 `/ (root)`，保存。
3. 等一两分钟，访问 `https://<你的用户名>.github.io/<仓库名>/`。

## 部署到自己的服务器

把整个文件夹放进网站目录即可，放子目录也能直接用：

```
/var/www/blog/        →  http://你的域名/blog/
/var/www/html/        →  http://你的域名/
```

Nginx / Apache 不需要任何额外配置。宝塔面板、虚拟主机同理：把文件上传到网站根目录即可。
想自定义「找不到页面」时，把 `404.html` 配给 `error_page 404` 就行。

## 留言

留言由 giscus 提供，内容保存在你 GitHub 仓库的 Discussions 里。
当前设置：读者点击「显示留言」后才加载 giscus 脚本，在此之前页面不访问任何外部网站。

每篇文章的留言按「页面网址的路径」对应，所以：

- 网址不变，留言就不丢；
- 换域名、把站点挪到别的子目录，或者改笔记文件名，那篇文章的留言会变成空白；
- 想改成「改名也不丢」，把 `giscus.config.json` 里的 `mapping` 改成 `specific`、`strict` 改成 `true`，并给每篇笔记开头写一行 `id: 任意唯一字符串`。

## 以后怎么更新

回到生成器，重新导出到这个文件夹并覆盖，再把改动的文件重新上传即可。
页面文件名由笔记路径决定，不会因为新增文章而变化，旧链接一直有效。

## 目录结构

```
index.html      首页
archive.html    归档（按年月）
tags.html       标签
post/           每篇文章一个页面
tag/            每个标签一个页面
search.html     站内搜索（纯静态，不联网）
assets/comments.js  留言区「点击后加载」用的小脚本
assets/         样式、搜索索引与图片等附件
404.html        找不到页面时的提示
.nojekyll       告诉 GitHub Pages 不要改写这些文件
```
