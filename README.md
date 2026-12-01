# homepage-main

静态个人网站页面，直接通过 GitHub Pages 等静态文件托管服务发布；不需要 Node、Docker 或后端构建。

## 页面

- `index.html`：个人首页与学习进度摘要
- `study-plan.html`：七周学习计划

## 静态资源

- `static/css/`：页面样式与主题
- `static/js/`：首页动态和学习进度摘要脚本
- `static/img/`：头像与背景图
- `static/fonts/`：站点字体
- `static/svg/qq-white.svg`：个人页联系图标

## 本地预览

直接打开 `index.html` 或 `study-plan.html` 即可。若浏览器限制本地文件的部分能力，可用任意静态文件服务器预览。

学习计划数据保存在浏览器本地；跨设备同步需在页面中配置 Supabase。发布前请确认计划页引用的公共导航资源已部署。

