import { icebreaker } from '@icebreakers/eslint-config'
import { miniProgramRuntimeRecommended } from 'weapp-vite/eslint'

export default icebreaker({
  miniProgram: true,
  vue: true,
  // docs/legacy 是改版前 README 的逐字节备份，不做格式化。
  ignores: ['CHANGELOG.md', 'README*.md', 'docs/legacy/**', 'apps/site/**', '.turbo/**', 'dist/**', '.weapp-vite/**'],
}, {
  ...miniProgramRuntimeRecommended,
  name: 'md3e/mini-program-runtime',
  ignores: ['src/**/{web,tests,__tests__,__mocks__}/**', 'src/**/*.{web,test,spec,config}.**', 'src/**/*.config.*'],
})
