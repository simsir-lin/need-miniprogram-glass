# 组件库
- 组件目录 `/src/component`
- 组件类型文件存放在 `/types/component`
- 组件类型模版
```typescript
/**
 * 组件名称
 */
declare namespace NeedMiniprogramGlass.组件英文名称 {
  /**
   * 数据
   */
  type Data = {
		/** 数据功能描述 */
    name: String 
    ...
  }

  /**
   * 属性
   */
  type Props = {
		/** 属性功能描述 */
    visible: {
      type: BooleanConstructor
      value: boolean
    }
    ...
  }

  /**
   * 方法
   */
  type Methods = {
    /** 方法功能描述 */
    close: () => void
    ...
  }
}
```