Page({
  onLoad(options) {
    if (options.url) {
      const url = decodeURIComponent(options.url)
      this.setData({
        src: url
      })
    }
  },
  onShareAppMessage() {
    const path = `/pages-common/webview/webview?url=${encodeURIComponent(this.data.src)}`
    return {
      path
    }
  }
})