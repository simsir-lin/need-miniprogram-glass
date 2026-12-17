// pages-component/glass-view/glass-view.ts
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showModal: false
  },

  onLikeTap() {
    this.setData({
      showModal: true
    })
  },

  onModalCancel() {
    this.setData({
      showModal: false
    })
    wx.showToast({
      title: '取消'
    })
  },

  onModalConfirm() {
    this.setData({
      showModal: false
    })
    wx.showToast({
      title: '确定'
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    // setTimeout(() => {
    //   this.onLikeTap()
    // }, 1000);
  },

  onResize(res) {
    console.log('page onresize', res);
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})