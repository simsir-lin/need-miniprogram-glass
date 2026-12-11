import { isDevelop } from './constant'

Page({
  data: {
    debug: false,
    theme: 'light'
  },
  onLoad() {
    wx.getSystemInfo({
      success: res => {
        this.setData({
          isDevelop: isDevelop,
          theme: res.theme,
          debug: res.enableDebug
        })
      }
    })
    wx.onThemeChange(res => {
      this.setData({
        theme: res.theme
      })
    })
  },
  to(
    e: WechatMiniprogram.BaseEvent<
      AnyObject,
      {
        page: string
      }
    >
  ) {
    if (!e.currentTarget.dataset.page) {
      // message.show({
      //   title: '案例正在开发中',
      //   glass: true
      // })
      return
    }
    wx.navigateTo({
      url: e.currentTarget.dataset.page
    })
  },
  switchDebug() {
    const enableDebug = !this.data.debug
    wx.setEnableDebug({
      enableDebug
    })
  },
  toWeb() {
    wx.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent('https://needcodestudio.com')}`
    })
  }
})
