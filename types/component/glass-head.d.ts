/**
 * 毛玻璃顶部导航栏
 */
declare namespace NeedMiniprogramGlass.GlassHead {
  /**
   * 数据
   */
  type Data = {
    /** 导航栏信息，attached 后由 navbar behavior 计算写入，未写入前为空 */
    navbar?: {
      /** 胶囊按钮位置信息，坐标以屏幕左上角为原点 */
      menuButtonRect: WechatMiniprogram.ClientRect
      /** 导航栏高度，等于胶囊按钮 top + height */
      height: Number
    }
  }

  /**
   * 属性
   */
  type Props = {
    /** 导航栏高度，默认空；为空时使用胶囊按钮计算出的高度 */
    height: {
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
    /** 是否固定在顶部，默认 false */
    fixed: {
      type: BooleanConstructor
      value: boolean
    }
    /** 层级，默认 99 */
    zIndex: {
      type: NumberConstructor
      value: number
    }
  }

  /**
   * 方法
   */
  type Methods = {
    /** 重新计算胶囊按钮位置与导航栏高度（内部方法，来源于 navbar behavior） */
    _resizeNavbar: () => void
  }
}
