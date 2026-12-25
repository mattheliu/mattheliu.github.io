// Give pyftsubset the CJK characters used in headings, leads, captions and questions.
// Latin text in the same lines falls back to Geist.
import {readFileSync} from 'node:fs'
import {entries,photos} from './archive.mjs'
import {library} from './library.mjs'
const display = [
  '要不要一起做点开源的东西？嗨，我是卓鑫。谁修好了这个？聊聊社区软盘盒相机里有这几张给我写封信所有经历',
  '这里收着我做过的 12 个项目。第一张是「声桥」，我大三时和队友一起做的。',
  ...entries.flatMap(row=>[row.name[0],row.role[0]]),
  ...photos.map(row=>row[3]),
  ...library.flatMap(item=>[item.cn,item.zhIntro]),
  ...Array.from(readFileSync(new URL('./main.js',import.meta.url),'utf8').matchAll(/\[t\('([^']+？)'/g),m=>m[1])
]
process.stdout.write(Array.from(new Set(display.join('').match(/[\p{Script=Han}，。？！「」·]/gu))).join(''))

