import {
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
    height: {
      type: String,
      value: ''
    },
    rgb: {
      type: String,
      value: 'var(--nm-glass-head-rgb)'
    },
    alpha: {
      type: Number,
      value: 1
    },
    fixed: {
      type: Boolean,
      value: false
    },
    zIndex: {
      type: Number,
      value: zIndex
    },
  }
})