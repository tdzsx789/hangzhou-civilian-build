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

### 在 Linux 系统上打包（推荐）

```bash
npm run build:linux
```

打包完成后，安装包将生成在 `dist` 目录下。

### 在 Windows 系统上打包

**重要提示**：在 Windows 上无法直接构建 Linux 包（AppImage 和 .deb 都需要 Linux 工具）。有以下几种解决方案：

#### 方式 1：使用 Docker（推荐）

需要先安装 [Docker Desktop](https://www.docker.com/products/docker-desktop)，然后运行：

**生成 .deb 包：**
```bash
npm run build:linux:docker
```

**生成 AppImage：**
```bash
npm run build:linux:appimage
```

这会自动使用 Docker 容器来构建 Linux 包，无需在 Windows 上安装 Linux 工具。

#### 方式 2：使用 WSL（Windows Subsystem for Linux）

如果已安装 WSL，可以在 WSL 中运行：

```bash
npm run build:linux:wsl
```

或者在 WSL 终端中直接运行：
```bash
npm run build:linux
```

#### 方式 3：在 Linux 系统上打包（最可靠）

将项目复制到 Linux 系统（Debian/Ubuntu），然后运行：
```bash
npm install
npm run build:linux
```

**推荐顺序**：
1. 如果有 Docker → 使用方式 1
2. 如果有 WSL → 使用方式 2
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

### 运行 AppImage 文件

AppImage 文件无需安装，直接运行即可：

```bash
chmod +x dist/*.AppImage
./dist/*.AppImage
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

1. 首次打包时，electron-builder 会下载 Electron 二进制文件，可能需要一些时间
2. 确保 `apps/program1` 目录下的所有文件都已准备好
3. 如果需要自定义应用图标，请将图标文件（512x512 PNG）放置在 `build/icon.png`

## 许可证

MIT

