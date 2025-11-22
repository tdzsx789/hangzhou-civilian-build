# 杭州市民委员会 - 基层组织制度历史回眸

这是一个基于 Electron 的桌面应用程序，可以将 `apps/program1` 打包成 Linux Debian 系统可以运行的安装文件。

## 功能特点

- ✅ 基于 Electron（内置 Chromium 浏览器引擎）
- ✅ 支持打包成 Debian (.deb) 安装包
- ✅ 跨平台支持（主要针对 Linux Debian）

## 环境要求

- Node.js 16.x 或更高版本
- npm 或 yarn

## 安装依赖

```bash
npm install
```

## 开发运行

```bash
npm start
```

## 打包成 Linux 安装包

本项目使用 `electron-packager` 和 `electron-installer-debian` 来打包 Debian 安装包。

### 在 Linux 系统上打包（推荐）

**注意**：`electron-installer-debian` 需要在 Linux 系统上运行（Debian/Ubuntu），因为它需要系统工具来创建 .deb 包。

```bash
npm install
npm run build:linux
```

打包过程分为两步：
1. 使用 `electron-packager` 打包应用
2. 使用 `electron-installer-debian` 创建 .deb 安装包

打包完成后，安装包将生成在 `dist/installers` 目录下。

### 在 Windows 系统上打包

**重要提示**：`electron-installer-debian` 需要在 Linux 系统上运行，因为它依赖 Linux 系统工具来创建 .deb 包。在 Windows 上有以下解决方案：

#### 方式 1：使用 WSL（Windows Subsystem for Linux，推荐）

如果已安装 WSL（Ubuntu/Debian），可以在 WSL 中运行：

```bash
# 在 WSL 中
cd /mnt/d/code/hangzhou-civilian-build
npm install
npm run build:linux
```

#### 方式 2：使用 Docker

需要先安装 [Docker Desktop](https://www.docker.com/products/docker-desktop)，然后创建一个 Dockerfile 或使用 Docker 容器：

```bash
# 使用 Docker 运行 Linux 容器
docker run -it --rm -v ${PWD}:/workspace -w /workspace node:18 bash
# 在容器内
npm install
npm run build:linux
```

#### 方式 3：在 Linux 系统上打包（最可靠）

将项目复制到 Linux 系统（Debian/Ubuntu），然后运行：
```bash
npm install
npm run build:linux
```

**推荐顺序**：
1. 如果有 WSL → 使用方式 1（最简单）
2. 如果有 Docker → 使用方式 2
3. 其他情况 → 使用方式 3

## 安装生成的安装包

### 安装 Debian 包 (.deb)

在 Debian/Ubuntu 系统上，可以使用以下命令安装：

```bash
sudo dpkg -i dist/*.deb
```

如果遇到依赖问题，可以运行：

```bash
sudo apt-get install -f
```


## 项目结构

```
.
├── main.js              # Electron 主进程文件
├── package.json         # 项目配置和依赖
├── apps/
│   └── program1/        # 要打包的应用程序
│       ├── index.html
│       └── static/      # 静态资源
└── dist/                # 打包输出目录
```

## 关于 Chrome 浏览器

Electron 应用内置了 Chromium 浏览器引擎，无需额外安装 Chrome 浏览器。应用会自动使用内置的 Chromium 引擎来渲染和运行您的应用程序。

## 注意事项

1. 首次打包时，electron-packager 会下载 Electron 二进制文件，可能需要一些时间
2. 确保 `apps/program1` 目录下的所有文件都已准备好
3. 如果需要自定义应用图标，请将图标文件（512x512 PNG）放置在 `build/icon.png`
4. `electron-installer-debian` 需要在 Linux 系统上运行，Windows 用户请使用 WSL 或 Docker
5. 打包前确保已安装必要的系统依赖（在 Debian/Ubuntu 上通常已包含）

## 许可证

MIT

