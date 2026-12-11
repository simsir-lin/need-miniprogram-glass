import {
  alpha
} from "../config"

Component({
  externalClasses: ['ext-class', 'open-type-class'],
  options: {
    virtualHost: true
  },
  properties: {
    height: {
      type: String,
      value: 'auto'
    },
    width: {
      type: String,
      value: '100%'
    },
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
      value: false
    },
    radius: {
      type: Number,
      value: -1
    },
    openType: {
      type: String,
      value: ''
    }
  },
  methods: {
    onTap() {
      this.triggerEvent('tap')
    }
  }
})