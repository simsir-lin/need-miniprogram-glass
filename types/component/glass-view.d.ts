/**
 * 毛玻璃容器
 */
declare namespace NeedMiniprogramGlass.GlassView {
  /**
   * 数据
   */
  type Data = {
    // 组件无内部数据
  }

  /**
   * 属性
   */
  type Props = {
    /** 容器高度，默认 auto；非 auto 时同时作为圆角 */
    height: {
      type: StringConstructor
      value: string
    }
    /** 容器宽度，默认 100% */
    width: {
      type: StringConstructor
      value: string
    }
    /** 背景色 RGB 值，默认 var(--nm-glass-bg-rgb) */
    rgb: {
      type: StringConstructor
      value: string
    }
    /** 背景色透明度，0 - 1，默认 0.8 */
    alpha: {
      type: NumberConstructor
      value: number
    }
    /** 是否显示阴影，默认 false */
    shadow: {
      type: BooleanConstructor
      value: boolean
    }
    /** 圆角，单位 px；小于 0 时使用 height 作为圆角，默认 -1 */
    radius: {
      type: NumberConstructor
      value: number
    }
    /** 开放能力类型，默认空 */
    openType: {
      type: StringConstructor
      value: string
    }
  }

  /**
   * 方法
   */
  type Methods = {
    /** 点击容器，触发 tap 事件 */
    onTap: () => void
  }
}
