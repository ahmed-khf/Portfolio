const sharp = require('sharp')
const fs = require('node:fs')
fs.mkdirSync('exports', {recursive:true})
async function exportWeb(name, source, width) {
  const file = 'exports/' + name + '.webp'
  await sharp('art/' + source + '.png').resize({width}).webp({quality:86}).toFile(file)
  const data = fs.readFileSync(file).toString('base64')
  console.log(name, data.length)
  for(const line of data.match(/.{1,2000}/g)) console.log('WEBP-' + name + '=' + line)
}
async function main() {
  await exportWeb('gyro','gyro',1220)
  await exportWeb('small','gyro',660)
  await exportWeb('rings','rings',920)
  await exportWeb('dial','dial',880)
}
main().catch(e=>{console.error(e);process.exitCode=1})
