# SENTINEL Launcher 官网

> 先守夜，再入场。

面向 SPT 玩家的 SENTINEL Launcher 官方产品站。纯静态 HTML / CSS / JavaScript，无框架、无运行时依赖、无第三方追踪脚本。界面、图标、九套真实主题截图与字体全部随仓库自托管。

正式地址：<https://65tiankehan.github.io/sentinel-launcher-site/>

## 页面内容

- **首屏**：Ember Vigil 品牌图标、Archivo 大标题、真实启动器界面与核心承诺。
- **产品能力**：受管启动链、只读自检、本地日志与私有持久化。文案与 v3.1.5 启动器实际边界一致。
- **九套主题**：Ember、Obsidian、Paper、Vice、Ocean、Leonida、Zinc、Chalk、Ink。点击色票或使用方向键 / Home / End 可切换预览；支持点击截图放大，Escape 或点击遮罩关闭。
- **边界说明**：会做什么、不会做什么，以及离线构建的更新边界。
- **下载**：Windows x64 v3.1.5 安装包、固定 SHA-256、复制校验值与 GitHub Release 链接。
- **社区**：GitHub 仓库、KOOK 频道与爱发电支持入口。
- **常见问题**：原生 `details` 折叠列表。

## 本地预览

在本目录运行任意静态文件服务器即可：

```powershell
python -m http.server 9360 --bind 127.0.0.1
```

打开 <http://127.0.0.1:9360/>。不要直接用 `file://` 验证，浏览器的剪贴板等 API 在非安全上下文下行为不同。

## 发布下载包

官网下载按钮固定指向：

```text
https://github.com/65tiankehan/sentinel-launcher-site/releases/download/launcher-v3.1.5/SENTINEL-Launcher-v3.1.5-win64.exe
```

发布前应上传经隔离验证的最终启动器 EXE，**不要上传候选补丁文件或测试夹具**。当前版本 v3.1.5 的 SHA-256：

```text
d8f1e299f6e546042820f482eae2ece17465c297cc4295a6d0c7487639a4b12a
```

若后续替换下载包，必须同步更新 `index.html` 中的校验值、版本标注与 JSON-LD，再重新验证下载地址。

## 部署到 GitHub Pages

仓库默认分支为 `main`。把本目录内容提交并推送到仓库根目录后，在仓库 **Settings → Pages** 选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`。`.nojekyll` 已就位，无需 Jekyll 构建。

`404.html` 为站内风格化错误页。`robots.txt`、`sitemap.xml` 与 canonical / Open Graph 地址均按正式地址书写。

## 目录

```text
index.html              页面语义结构、内联图标 sprite、下载与 FAQ
styles.css              暖黑 / Ember 设计系统、响应式、动效降级
main.js                 菜单、滚动揭示、九主题预览、灯箱、校验值复制
404.html                独立自包含的错误页
robots.txt / sitemap.xml / .nojekyll
assets/
  favicon.ico           多尺寸 Windows 图标
  og-cover.png          1200 × 630 社交分享封面
  brand/                Ember Vigil 图标与头像尺寸
  fonts/                自托管 Archivo 可变字体 normal / italic
  shots/                从真实启动器 EXE 采集并压缩的界面和九主题截图
```

## 浏览器验证

在 Chromium 对本地站点做真实 DOM 与交互验收：

- 桌面 1440×1000：九主题全部切换、键盘方向键 / Home / End、灯箱打开与 Escape / 遮罩关闭、SHA-256 复制、FAQ 折叠，全部通过，无控制台错误与坏资源。
- 响应式：1440 / 1280 / 1024 / 860 / 768 / 390 / 320 宽度无横向溢出。768 以下能力卡与主题色票切为单列 / 三列；320 下下载标题、下载按钮、边界与 bento 标题不再孤字或溢出。
- 社交封面与站点截图均为当前 Ember Vigil 品牌版本，不是概念稿。

## 边界

官网只介绍与分发启动器，不包含、不承诺任何游戏内功能。启动器不会注入游戏、不读写游戏内存、不改存档；官网静态页也不收集访问者身份或上传本地数据。
