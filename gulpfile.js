const path = require('path'),
  gulp = require('gulp'),
  clean = require('gulp-clean'),
  cleanCSS = require('gulp-clean-css'),
  gulpHtmlmin = require('gulp-htmlmin'),
  gulpReplace = require('gulp-replace'),
  gulpIf = require('gulp-if'),
  gulpUglify = require('gulp-uglify'),
  gulpTypescript = require('gulp-typescript'),
  gulpDoc = require('./gulp-plugin-doc')

// 配置
const config = {
  version: require('./package.json').version,
  root: path.resolve(__dirname),
  src: path.resolve(__dirname, './src/component'),
  dist: path.resolve(__dirname, './miniprogram_dist'),
  docs: path.resolve(__dirname, './docs')
}

// 清空生成目录和文件
gulp.task(`clean-ui`, () =>
  gulp
    .src(config.dist, {
      read: false,
      allowEmpty: true
    })
    .pipe(clean())
)

// 更新日志
// gulp.task(`changelog`, cb => {
//   const color = {
//     U: '#747C7C',
//     A: '#048444',
//     F: '#FC0404'
//   }
//   const changelog = require('./package.json').changelog
//   let tips = `## 📦 小程序npm组件库v${config.version}已更新 \n`
//   changelog.forEach((log, index) => {
//     tips += `${index + 1}. <font color="${color[log[0]]}">${log.substring(1)}</font>\n`
//   })
//   const url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=6c8f538b-39de-4fba-83ae-ff86245172de'
//   // eslint-disable-next-line promise/catch-or-return
//   axios({
//     method: 'post',
//     url: `https://koa2.weike.fm/sentry_hooks/direct?redirect_url=${url}`,
//     data: {
//       msgtype: 'markdown',
//       markdown: {
//         content: `${tips}`
//       }
//     }
//   }).then(function (response) {
//     // eslint-disable-next-line promise/no-callback-in-promise
//     cb()
//     return response
//   })
// })

// 工具函数
const copy = ext => gulp.src(`${config.src}/**/*.${ext}`).pipe(gulp.dest(config.dist))

// 构建
// 构建typescript
const tsProject = gulpTypescript.createProject(path.join(config.root, './tsconfig.json'))
gulp.task(`build-ts`, () => {
  return gulp
    .src(`${config.src}/**/*.ts`)
    .pipe(
      gulpIf(file => {
        return file.path === path.resolve(config.src, './index.ts')
      }, gulpReplace('develop', config.version))
    )
    .pipe(tsProject())
    .js.pipe(
      gulpUglify({
        compress: {
          drop_debugger: true,
          unsafe_math: true
        }
      })
    )
    .pipe(gulp.dest(config.dist))
})

// 构建javascript
gulp.task(`build-js`, () => copy('js'))

// 构建wxml
gulp.task(`build-wxml`, () => {
  return gulp
    .src(`${config.src}/**/*.wxml`)
    .pipe(
      gulpHtmlmin({
        collapseWhitespace: true
      })
    )
    .pipe(gulp.dest(config.dist))
})

// 构建wxss
gulp.task(`build-wxss`, () => {
  return gulp
    .src(`${config.src}/**/*.wxss`)
    .pipe(
      gulpIf(
        file => {
          return ![
            path.resolve(config.src, './index.wxss'),
            path.resolve(config.src, './color.wxss'),
            path.resolve(config.src, './dark.wxss')
          ].includes(file.path)
        },
        // 注释 @import.wxss文件，跳过sass插件处理
        gulpReplace(/@import (.+?)\.wxss['"];/gi, function (match) {
          return '/* clean-css ignore:start */ ' + match + ' /* clean-css ignore:end */'
        })
      )
    )
    .pipe(
      gulpIf(
        file => {
          return ![
            path.resolve(config.src, './index.wxss'),
            path.resolve(config.src, './color.wxss'),
            path.resolve(config.src, './dark.wxss')
          ].includes(file.path)
        },
        cleanCSS({
          debug: true
        })
      )
    )
    .pipe(gulp.dest(config.dist))
})

gulp.task(`build-other`, () => copy('json'))

gulp.task(
  `build-ui`,
  gulp.series(`clean-ui`, gulp.parallel('build-ts', 'build-js', 'build-wxml', 'build-wxss', 'build-other'))
)

// 文档生成
gulp.task(`clean-docs`, () =>
  gulp
    .src(config.docs, {
      read: false,
      allowEmpty: true
    })
    .pipe(clean())
)

gulp.task(`js2md`, () => gulp.src(`${config.dist}/**/*.js`).pipe(gulpDoc()).pipe(gulp.dest(config.docs)))

gulp.task(`build-docs`, gulp.series('clean-docs', 'js2md'))
