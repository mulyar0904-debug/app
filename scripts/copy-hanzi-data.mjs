import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const source = fs.readFileSync(path.join(root, 'src/data/lesson.ts'), 'utf8')
const characters = [...new Set(Array.from(source).filter((character) => /\p{Script=Han}/u.test(character)))]
const targetDirectory = path.join(root, 'public/hanzi')
fs.mkdirSync(targetDirectory, { recursive: true })

const missing = []
for (const character of characters) {
  const sourceFile = path.join(root, `node_modules/hanzi-writer-data/${character}.json`)
  if (!fs.existsSync(sourceFile)) {
    missing.push(character)
    continue
  }
  fs.copyFileSync(sourceFile, path.join(targetDirectory, `${character}.json`))
}
console.log(`Copied ${characters.length - missing.length} local Hanzi data files.`)
if (missing.length) console.log(`No stroke data for: ${missing.join(' ')}`)
