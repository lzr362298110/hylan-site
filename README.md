# 宏雷 HyLan · 个人主页与 AI 免费资料库

零构建（Zero-Build）纯静态个人网站，完整承接原飞书知识库全部 9 期视频资料（`【48】`–`【56】`），支持实时搜索、多标签筛选、单期链接直达（如 `#ep56`）与一键复制链接，并预留了个人作品集板块。

## 目录结构

```text
hylan-site/
├── index.html          # 网站主入口（双击即可在浏览器本地预览）
├── styles.css          # 赛博黑曜石 + 金橙品牌视觉与移动端响应式样式
├── app.js              # 搜索、筛选、弹窗详情、URL Hash 直达与一键复制逻辑
├── data/
│   └── episodes.js     # 全站数据源（以后新增第【57】期只需在此文件顶部添加一条）
└── assets/
    ├── avatar.jpg      # 宏雷新头像（256x256）
    └── cover.jpg       # 定制顶部全景横幅（2000x400）
```

## 本地预览

无需安装任何依赖，直接双击打开 `index.html` 即可在浏览器中查看完整效果。

## 部署到 Cloudflare Pages（免费不限流量）

1. 在 GitHub 新建一个仓库（例如 `hylan-site`），将本目录推送上去。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择该仓库。
3. 构建设置留空（**Build command** 留空，**Build output directory** 填 `/` 或留空），点击 **Save and Deploy**。
4. 绑定你在阿里云 / 腾讯云 / Cloudflare / Porkbun 购买的个人域名，即可长期稳定分发。
