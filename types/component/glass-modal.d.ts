/**
 * 毛玻璃弹窗
 */
declare namespace NeedMiniprogramGlass.GlassModal {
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
    /** 弹窗标题，默认空；为空时不显示 */
    title: {
      type: StringConstructor
      value: string
    }
    /** 弹窗内容，默认空；为空时不显示 */
    content: {
      type: StringConstructor
      value: string
    }
    /** 确认按钮文案，默认 确定 */
    confirmText: {
      type: StringConstructor
      value: string
    }
    /** 取消按钮文案，默认 取消；为空时不显示取消按钮 */
    cancelText: {
      type: StringConstructor
      value: string
    }
    /** 确认按钮文字颜色，默认 rgba(0,0,0,0.72) */
    confirmColor: {
      type: StringConstructor
      value: string
    }
    /** 取消按钮文字颜色，默认 rgba(0,0,0,1) */
    cancelColor: {
      type: StringConstructor
      value: string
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
    /** 空方法，用于阻止弹窗内容区域的点击事件冒泡到遮罩层 */
    empty: () => void
    /** 点击遮罩或取消按钮，触发 cancel 事件，detail 为 { from: 'mask' | 'button' } */
    cancel: (e: WechatMiniprogram.BaseEvent<WechatMiniprogram.IAnyObject, { from: 'mask' | 'button' }>) => void
    /** 点击确认按钮，触发 confirm 事件 */
    confirm: () => void
  }
}
