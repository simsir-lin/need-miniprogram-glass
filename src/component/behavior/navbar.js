module.exports = Behavior({
  data: {},
  attached() {
    this._resizeNavbar()
  },
  pageLifetimes: {
    resize() {
      this._resizeNavbar()
    }
  },
  methods: {
    _resizeNavbar() {
      const menuButtonRect = !wx.getMenuButtonBoundingClientRect ? {
        bottom: 69,
        height: 32,
        left: 283,
        right: 370,
        top: 37,
        width: 87,
      } : wx.getMenuButtonBoundingClientRect()
      // const style = `width:100%;height:${menuButtonRect.top + menuButtonRect.height}px;padding-top:${menuButtonRect.top}px;`
      this.setData({
        navbar: {
          menuButtonRect,
          height: menuButtonRect.top + menuButtonRect.height
        }
      })
    }
  }
})