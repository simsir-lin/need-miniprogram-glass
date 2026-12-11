import {
  alpha,
  zIndex
} from "../config"

const navbar = require('../behavior/navbar')

Component({
  options: {
    virtualHost: true
  },
  externalClasses: ['ext-class'],
  behaviors: [navbar],
  properties: {
    rgb: {
      type: String,
      value: 'var(--nm-glass-bg-rgb)'
    },
    alpha: {
      type: Number,
      value: alpha
    },
    shadow: {
      type: Boolean,
      value: true
    },
    zIndex: {
      type: Number,
      value: zIndex
    },
    home: {
      type: String,
      value: ''
    },
  },
  methods: {
    back() {
      const pages = getCurrentPages()
      if (pages.length <= 1 && this.data.home) {
        return wx.restartMiniProgram({
          path: this.data.home
        })
      }
      wx.navigateBack()
    }
  }
})