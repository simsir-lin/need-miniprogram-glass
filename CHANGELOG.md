# 更新日志

本项目的所有显著变更都将记录在此文件中。版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/) 规范。

## [1.0.2] - 2026-12-17

### ✨ 新增
- **glass-modal**：新增毛玻璃弹窗组件，支持自定义标题、内容、按钮文案与颜色，以及 `cancel` / `confirm` 事件
- **glass-head**：新增 `fixed` 属性（默认 `false`），支持切换固定顶部或相对定位
- **types**：新增 `glass-modal` 类型定义，补充 `glass-head` 的 `fixed` 属性及入口 `alpha` 类型

### 🛠 变更
- **glass-head**：默认定位由 `fixed` 调整为 `relative`，如需固定在页面顶部请显式传入 `fixed` 属性

## [1.0.1] - 2026-12-11

### 🛠 优化
- 将 `color.wxss`、`dark.wxss` 合并至 `index.wxss`，简化样式管理并完善暗黑模式样式变量
- **glass-head / glass-back / glass-view**：开启 `styleIsolation: "isolated"` 样式隔离
- **glass-head**：优化顶部渐变模糊层次表现

### 🐛 修复
- **glass-back**：返回箭头颜色改用 `--nm-black` CSS 变量，修复暗黑模式下箭头显示异常问题

## [1.0.0] - 2026-12-11

### 🎉 首次发布
- 发布首批毛玻璃风格组件：`glass-view`、`glass-head`、`glass-back`
- 支持亮色 / 暗黑模式自动适配与 Pad / PC 端尺寸兼容
- 提供完整 TypeScript 类型定义
