# 🌍 全球天气探索网站

一个使用 Next.js 和 Open-Meteo API 构建的天气网站，可以随机展示世界各地的实时天气情况。

## ✨ 功能特点

- 🌍 **全球覆盖**: 包含中国、美国、欧洲、亚洲、澳洲等主要城市
- 🎲 **随机展示**: 每次刷新都会随机选择一个城市的天气
- 📊 **详细信息**: 显示温度、湿度、风速、天气描述等完整信息
- 🎨 **美观界面**: 使用 Tailwind CSS 构建的现代化响应式设计
- ⚡ **实时数据**: 通过 Open-Meteo API 获取最新的天气数据
- 🔄 **一键刷新**: 可以随时查看其他城市的天气情况

## 🚀 技术栈

- **前端框架**: Next.js 15
- **样式**: Tailwind CSS 4
- **语言**: TypeScript
- **API**: Open-Meteo (免费天气API)
- **部署**: 支持 Vercel、Netlify 等平台

## 📦 安装和运行

### 前置要求
- Node.js 18+ 
- npm 或 yarn

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 开发模式运行
```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本
```bash
npm run build
# 或
yarn build
```

### 启动生产版本
```bash
npm start
# 或
yarn start
```

## 🌐 访问

开发模式下，网站将在 [http://localhost:3000](http://localhost:3000) 运行。

## 📱 响应式设计

网站完全响应式，支持各种设备：
- 📱 手机端
- 📱 平板端  
- 💻 桌面端

## 🔧 自定义配置

### 添加新城市
在 `app/components/WeatherCard.tsx` 文件中的 `cities` 数组添加新城市：

```typescript
const cities = [
  // 现有城市...
  { name: '新城市名', lat: 纬度, lon: 经度 },
];
```

### 修改样式
- 主要样式在 `app/globals.css`
- 组件样式使用 Tailwind CSS 类名
- 可以自定义颜色、字体、动画等

## 📊 API 信息

使用 [Open-Meteo](https://open-meteo.com/) 提供的免费天气 API：
- 🌍 全球覆盖
- 📡 实时数据
- 🆓 完全免费
- 🔒 无需 API 密钥

## 🎯 支持的城市

### 中国城市
- 北京、上海、广州、深圳
- 杭州、成都、西安、南京
- 武汉、重庆

### 国际城市
- 纽约 (美国)
- 伦敦 (英国)
- 巴黎 (法国)
- 东京 (日本)
- 悉尼 (澳大利亚)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License

## 🙏 致谢

- [Open-Meteo](https://open-meteo.com/) - 提供天气数据
- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
