const {
  screenWidth,
  screenHeight
} = require('@/utils/device');

module.exports = Behavior({
  data: {},
  lifetimes: {
    attached() {
      const width = screenWidth()
      const height = screenHeight()
      this._resizeRender(width, height)
    }
  },
  pageLifetimes: {
    resize(res) {
      const {
        size
      } = res
      // res.deviceOrientation: portrait
      // size.screenWidth  screenHeight
      // size.windowWidth  windowHeight
      const width = size.screenWidth || size.windowWidth
      const height = size.screenHeight || size.windowHeight
      this._resizeRender(width, height)
    }
  },
  methods: {
    _resizeRender(width, height) {
      console.log('resize', width, height);
      let type = 0
      let typeText = ''
      let pc = ''
      const aspectRatio = width / height
      if (aspectRatio > 0.56 && aspectRatio < 0.7) {
        type = 2 // 阔手机 平板竖着
        typeText = 'duo'
      } else if (aspectRatio >= 0.9) {
        type = 3 // 大折叠内屏，平板
        typeText = 'pad'
      } else {
        type = 1 // 正常手机
        typeText = 'phone'
      }
      const isPhone = width <= 480
      if (!isPhone) {
        type = 3 // 大折叠内屏，平板
        typeText = 'pad'
        if (width >= 834) {
          pc = 'large'
        } else if (width >= 744) {
          pc = 'middle'
        } else if (width >= 620) {
          pc = 'mini'
        } else {
          pc = ''
        }
      }
      this.setData({
        resize: {
          type,
          typeText,
          pc,
          width,
          height,
          widthStyle: `width:100%;max-width:${!isPhone ? '420px' : '100%'};`
        }
      })
    }
  }
})