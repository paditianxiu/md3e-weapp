import { cpSync, existsSync, mkdirSync, realpathSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)))
const output = join(root, '.tmp', 'npm')
const staging = join(output, 'package')
mkdirSync(output, { recursive: true })
if (realpathSync(output) !== output || dirname(staging) !== output || (existsSync(staging) && realpathSync(staging) !== staging)) {
  throw new Error(`Unexpected package staging path: ${staging}`)
}
rmSync(staging, { recursive: true, force: true })
mkdirSync(staging)
cpSync(join(root, 'src', 'md3e'), join(staging, 'lib'), { recursive: true })
cpSync(join(root, 'licenses'), join(staging, 'licenses'), { recursive: true })
for (const name of ['package.json', 'README.md']) {
  cpSync(join(root, 'npm', name), join(staging, name))
}
for (const name of ['LICENSE', 'NOTICE']) {
  cpSync(join(root, name), join(staging, name))
}
