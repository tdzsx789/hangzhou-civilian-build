const installer = require('electron-installer-debian');
const path = require('path');
const fs = require('fs');

const options = {
  src: path.join(__dirname, 'dist', '基层组织制度历史回眸-linux-x64'),
  dest: path.join(__dirname, 'dist', 'installers'),
  arch: 'amd64',
  options: {
    name: 'hangzhou-civilian',
    productName: '基层组织制度历史回眸',
    genericName: '基层组织制度历史回眸',
    description: '杭州市民委员会 - 基层组织制度历史回眸',
    productDescription: '杭州市民委员会 - 基层组织制度历史回眸',
    version: '1.0.0',
    maintainer: 'Hangzhou Civilian <info@example.com>',
    homepage: 'https://example.com',
    categories: ['Utility'],
    depends: [
      'libnss3',
      'libatk-bridge2.0-0',
      'libdrm2',
      'libxkbcommon0',
      'libxcomposite1',
      'libxdamage1',
      'libxfixes3',
      'libxrandr2',
      'libgbm1',
      'libasound2'
    ],
    priority: 'optional'
  }
};

// 检查图标文件
const iconPath = path.join(__dirname, 'build', 'icon.png');
if (fs.existsSync(iconPath)) {
  options.options.icon = iconPath;
}

async function main() {
  console.log('Creating Debian package...');
  try {
    await installer(options);
    console.log('Successfully created Debian package at', options.dest);
  } catch (err) {
    console.error('Error creating Debian package:', err);
    process.exit(1);
  }
}

main();

