# New Horizon Supply — Coming Soon 静态页面

## 目录结构
```
index.html            页面结构（单页，无框架依赖）
assets/style.css      全部样式（含响应式断点 1024 / 760 / 560）
assets/main.js        入场动画、按钮平滑滚动（可选，删掉不影响显示）
assets/hero.jpg       首屏背景图（2400×762）
assets/hero.webp      首屏背景图 WebP 版（体积更小，优先加载）
assets/favicon.svg    站点图标
```

## 上传部署
1. 把 `index.html` 和整个 `assets/` 目录一起上传到网站根目录（如 Nginx 的 `/var/www/html`、宝塔 `站点根目录`、OSS/COS 的 Bucket 根目录）。
2. 保持相对路径不变：`index.html` 与 `assets/` 必须同级。
3. 无需 Node、无需构建，纯静态文件，任何静态托管都能跑。

### Nginx 参考
```nginx
server {
    listen 80;
    server_name newhorizonsupply.com;
    root /var/www/nhs;
    index index.html;
    location / { try_files $uri $uri/ =404; }
    location ~* \.(jpg|webp|svg|css|js)$ { expires 7d; }
}
```

## 常用修改位置
- 文案：`index.html` 中 `.hero-inner` 内的 eyebrow / h1 / lead / pill。
- 四大业务卡片：`.feature-list` 内的四个 `<li class="feature">`。
- 联系方式：`<footer>` 中的邮箱与地址（同时记得改 JSON-LD 里的信息）。
- 主色：`assets/style.css` 顶部 `:root` 变量（`--navy` `--blue` `--sky` `--footer-bg`）。

## 兼容性
Chrome / Edge / Safari / Firefox 近两年版本，iOS Safari 14+，Android Chrome 90+。
图片使用 `<picture>` + WebP，老浏览器自动回退 JPG。
