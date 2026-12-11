/**
 * 毛玻璃返回按钮
 */
declare namespace NeedMiniprogramGlass.GlassBack {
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
    /** 是否显示阴影，默认 true */
    shadow: {
      type: BooleanConstructor
      value: boolean
    }
    /** 层级，默认 99 */
    zIndex: {
      type: NumberConstructor
      value: number
    }
    /** 首页路径，默认空；页面栈只有一页时点击返回将重启到该路径 */
    home: {
      type: StringConstructor
      value: string
    }
  }

  /**
   * 方法
   */
  type Methods = {
    /** 点击返回；页面栈只有一页且设置了 home 时重启到首页，否则返回上一页 */
    back: () => void
    /** 重新计算胶囊按钮位置与导航栏高度（内部方法，来源于 navbar behavior） */
    _resizeNavbar: () => void
  }
}
