// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const env = typeof __wxConfig !== 'undefined' ? __wxConfig.envVersion || 'release' : 'release'

export const isProduction = env === 'release'
export const isDevelop = env === 'develop' || env === 'trial'
