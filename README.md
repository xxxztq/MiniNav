# 极简导航 / TICT导航页

一个现代化的导航页面，帮助您快速访问常用网站和应用。

## ✨ 特性

- 🎨 **现代设计** - 毛玻璃效果、流畅动画、深色模式支持
- 📂 **分类管理** - 自定义应用分类，支持拖拽排序
- 🖼️ **背景自定义** - 随机背景图片或自定义图片URL
- 💬 **一言名言** - 随机显示励志句子
- 🔧 **高度可配置** - 底部栏数量、搜索引擎、API地址均可自定义
- 🔒 **隐私安全** - 数据本地存储，不收集用户信息

## 📦 两个版本

| 版本 | 适用场景 | 数据存储 |
|------|---------|---------|
| **企业Docker版** | 企业内网部署，多人共享 | 服务器JSON文件 |
| **浏览器扩展版** | 个人使用，离线可用 | 浏览器本地存储 |

---

## 🐳 企业Docker版

### 快速部署

```bash
docker-compose up -d --build
```

访问 http://localhost:8080

### 数据持久化

数据存储在 Docker 卷 `navinocode-data` 中，容器重启不会丢失。

### 配置文件

| 文件 | 说明 |
|------|------|
| `docker-compose.yml` | Docker编排配置 |
| `Dockerfile` | 镜像构建配置 |
| `server/` | Node.js后端API |
| `shared/defaultData.json` | 默认分类和应用数据 |

---

## 🧩 浏览器扩展版

### 安装步骤

1. 进入扩展目录：`extension/`
2. 安装依赖：`npm install`
3. 构建：`npm run build`
4. 打开 Edge `edge://extensions/` 或 Chrome `chrome://extensions/`
5. 开启"开发人员模式"
6. 点击"加载解压缩的扩展"
7. 选择 `extension/dist` 文件夹

### 功能说明

- 替换浏览器新标签页
- 数据存储在 `chrome.storage.local`
- 无需网络连接，完全离线可用

---

## 🛠️ 技术栈

- **前端**: React 18 + Vite + TailwindCSS
- **UI组件**: Radix UI + Lucide Icons
- **后端**: Node.js + Express (企业版)
- **扩展**: Chrome Extension Manifest V3

## 📁 项目结构

```
├── src/                  # 前端源码
│   ├── components/       # React组件
│   ├── pages/            # 页面
│   ├── hooks/            # 自定义Hooks
│   └── lib/              # 工具函数
├── server/               # 后端API (企业版)
├── extension/            # 浏览器扩展版
│   ├── src/              # 扩展前端源码
│   ├── dist/             # 构建输出
│   └── manifest.json     # 扩展配置
├── public/               # 静态资源
├── shared/               # 共享数据
├── Dockerfile            # Docker构建
└── docker-compose.yml    # Docker编排
```

## 📝 自定义配置

打开设置（右上角齿轮图标）可配置：

- 底部栏最大应用数
- 一言API地址
- 随机背景图片API
- 应用图标API
- 搜索引擎
- 背景亮度/模糊度

## 📄 许可证

MIT License

---

**作者**: 朱天琦

---

## 📢 NOTICE

本项目基于 [Navinocode](https://github.com/y-shi23/Navinocode) 进行修改和二次开发。感谢原作者的开源贡献！
