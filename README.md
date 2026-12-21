# 杨凡 · B 端产品经理作品集

一个纯静态、无构建步骤的个人作品集网站。

## 结构

```
作品集/
├─ index.html                 页面结构
├─ styles.css                 样式
├─ app.js                     项目渲染、筛选、项目详情弹窗、滚动动画
├─ data.js                    项目数据（改内容主要改这里）
└─ assets/
   └─ 杨凡-B端产品经理-简历.pdf
```

## 本地预览

```powershell
cd D:\Work\deepseekHarness\工作区\作品集
python -m http.server 8080
```

打开 <http://127.0.0.1:8080>。

> 也可以直接双击 `index.html`，但用本地服务器更接近真实部署效果。

## 修改内容

- **改项目**：编辑 `data.js` 里的 `projects` 数组。每个项目包含 `client`、`title`、`period`、`role`、`metrics`、`challenge`、`actions`、`outcomes`、`lesson`。
- **改联系方式**：编辑 `index.html` 里的 `emailLink`、`phoneLink` 和页头、页脚文字。
- **改简历附件**：替换 `assets/杨凡-B端产品经理-简历.pdf`。

## 脱敏说明

默认项目客户名使用「某头部白酒集团」「某白酒集团」等匿名表述，页面也注明了公开版已做脱敏。
如果确认没有保密协议限制，可以把 `data.js` 里的 `client` 改成真实客户名称；
但**不要公开客户内部数据、系统截图、源代码或原始文档**。

## 部署到公网

这是静态站点，任选一种：

- **GitHub Pages**：把 `作品集/` 推到仓库，Settings → Pages → 选择根目录发布。
- **Netlify**：新建站点，直接把 `作品集` 文件夹拖进去（无需构建命令）。
- **Vercel**：Import Git Repository，Framework 选 Other，Output 目录保持当前目录。

## 已部署

- GitHub 仓库：<https://github.com/PremiumQAQ/yangfan-portfolio>
- 在线地址：<https://premiumqaq.github.io/yangfan-portfolio/>
- Pages 设置：`main` 分支，根目录发布；更新文件后会自动重新构建。
