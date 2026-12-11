const through = require('through2')
const { exec } = require('child_process')
const path = require('path')

module.exports = function () {
  return through.obj(function (file, encoding, cb) {
    const contents = String(file.contents)
    // console.log('code ---- ', code);
    exec(`node -e "typescript-documentation -e"`, (error, stdout, stderr) => {
      if (error) {
        // eslint-disable-next-line no-console
        console.error(`error: ${error.message}`)
        return
      }
      if (stderr) {
        // eslint-disable-next-line no-console
        console.error(`stderr: ${stderr}`)
        return
      }

      //       ## 属性
      // | name            | description      | type    | default value   |
      // | :-------------- | :--------------- | :------ | :-------------- |
      // | visible         | 弹窗显示控制     | Boolean | false           |
      // | title           | 弹窗标题         | String  |                 |

      // const contents = stdout.replace(/\[Function: (Number|String|Array|Object)\]/g, '$1')
      // eslint-disable-next-line no-console
      // console.log(file.path, '---', contents)
      // file.contents = Buffer.from(contents)
      // const name = path.basename(file.relative).split('.')[0]
      // file.path = `${file.path.replace(file.relative, '')}${name}.md`
      // this.push(file) // 确保文件会传给下一个插件
      cb()
    })
  })
}
