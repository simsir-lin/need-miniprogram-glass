# need-miniprogram-glass

![预览图](https://raw.githubusercontent.com/simsir-lin/need-miniprogram-glass/main/screenshot.png "预览图")

## 🙋 介绍
由 [NeedCodeStudio.](https://needcodestudio.com) 开发的一套小程序玻璃风格组件库。

## 🔥 特性

1. 适配暗夜模式
2. 适配小程序平板端
3. 体积小，wxml/wxss 代码压缩
4. 详细类型定义文件，与 npm 包捆绑

## 🧑‍💻 使用
1. 下载安装
```bash
npm install need-miniprogram-glass --save
```
2. 点击开发者工具中的菜单栏：工具 --> 构建 npm
3. 引入封装库
```javascript
import glass from 'need-miniprogram-glass'
```
4. 引入组件
```json
{
  "usingComponents": {
		"glass-back": "need-miniprogram-glass/glass-back/glass-back"
	},
}
```

### 尺寸单位
为了兼容 PC 端 和 Pad 端，所有组件采用 `px` 作为尺寸单位，请在使用时注意。


### 暗黑模式
所有组件自动适配`暗黑模式`，如需取消，请找到自己项目 `miniprogram_npm` 文件夹，打开 `miniprogram_npm/need-miniprogram-ui/dark.wxss`，把里面的内容清空即可（需保留dark.wxss文件）。

### 组件类型定义

```
declare namespace NeedMiniprogramGlass.xxxx {
  type Data = {}

  type Props = {}

  type Instance = {}

  ...
}
```

## 组件文档

> 属性名在 wxml 中使用短横线写法，如 `openType` 写作 `open-type`。
> `rgb` 默认取 CSS 变量 `--nm-glass-bg-rgb`（亮色模式为 `255, 255, 255`，暗夜模式为 `39, 39, 39`）；`glass-head` 默认取 `--nm-glass-head-rgb`（亮色模式为 `255, 255, 255`，暗夜模式为 `13, 13, 13`）。

### glass-view 毛玻璃容器

**Props**

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| height | String | `auto` | 容器高度；非 `auto` 时同时作为圆角 |
| width | String | `100%` | 容器宽度；为 `100%` 时自动设置 `flex-grow: 1`，否则设置 `flex-shrink: 0` |
| rgb | String | `var(--nm-glass-bg-rgb)` | 背景色 RGB 值，形如 `255, 255, 255` |
| alpha | Number | `0.72` | 背景色透明度，取值 0 - 1 |
| shadow | Boolean | `false` | 是否显示阴影 |
| radius | Number | `-1` | 圆角，单位 `px`；小于 0 时使用 `height` 作为圆角 |
| openType | String | `''` | 开放能力类型；传入后内部渲染透明 `<button>` 触发微信开放能力（如 `share`） |

> 内置按压放大与松手回弹的液态玻璃交互动效。

**Events**

| 事件名 | 说明 | detail |
| --- | --- | --- |
| tap | 点击容器时触发 | 无 |

### glass-head 毛玻璃顶部导航栏

**Props**

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| height | String | `''` | 导航栏高度；为空时使用胶囊按钮计算出的高度 |
| rgb | String | `var(--nm-glass-head-rgb)` | 背景色 RGB 值，形如 `255, 255, 255` |
| alpha | Number | `1` | 背景色透明度，取值 0 - 1 |
| fixed | Boolean | `false` | 是否固定在顶部 |
| zIndex | Number | `99` | 层级 |

**Events**

| 事件名 | 说明 | detail |
| --- | --- | --- |
| 无 | 该组件不向外发送事件 | - |

### glass-back 毛玻璃返回按钮

**Props**

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| rgb | String | `var(--nm-glass-bg-rgb)` | 背景色 RGB 值，形如 `255, 255, 255` |
| alpha | Number | `0.72` | 背景色透明度，取值 0 - 1 |
| shadow | Boolean | `true` | 是否显示阴影 |
| zIndex | Number | `99` | 层级 |
| home | String | `''` | 首页路径；页面栈只有一页时，点击返回将重启到该路径 |

**Events**

| 事件名 | 说明 | detail |
| --- | --- | --- |
| 无 | 该组件不向外发送事件（点击由组件内部处理返回逻辑） | - |

### glass-modal 毛玻璃弹窗

**Props**

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title | String | `''` | 弹窗标题；为空时不显示 |
| content | String | `''` | 弹窗内容；为空时不显示 |
| confirmText | String | `确定` | 确认按钮文案 |
| cancelText | String | `取消` | 取消按钮文案；为空时不显示取消按钮 |
| confirmColor | String | `rgba(0,0,0,1)` | 确认按钮文字颜色 |
| cancelColor | String | `rgba(0,0,0,1)` | 取消按钮文字颜色 |
| zIndex | Number | `99` | 层级 |

**Events**

| 事件名 | 说明 | detail |
| --- | --- | --- |
| cancel | 点击遮罩或取消按钮时触发 | `{ from: 'mask' \| 'button' }` |
| confirm | 点击确认按钮时触发 | 无 |

## 📝 更新日志

详细版本变更请查看 [CHANGELOG.md](./CHANGELOG.md)。
