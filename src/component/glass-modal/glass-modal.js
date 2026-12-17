import {
  zIndex
} from "../config"

Component({
  options: {
    virtualHost: true
  },
  properties: {
    title: String,
    content: String,
    confirmText: {
      type: String,
      value: '确定'
    },
    cancelText: {
      type: String,
      value: '取消'
    },
    confirmColor: {
      type: String,
      value: 'rgba(0,0,0,0.72)'
    },
    cancelColor: {
      type: String,
      value: 'rgba(0,0,0,1)'
    },
    zIndex: {
      type: Number,
      value: zIndex
    },
  },
  methods: {
    empty() {},
    cancel(e) {
      this.triggerEvent('cancel', {
        from: e.currentTarget.dataset.from
      })
    },
    confirm() {
      this.triggerEvent('confirm')
    }
  }
})