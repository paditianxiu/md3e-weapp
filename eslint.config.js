import { icebreaker } from '@icebreakers/eslint-config'
import { miniProgramRuntimeRecommended } from 'weapp-vite/eslint'

export default icebreaker({
  miniProgram: true,
  vue: true,
  ignores: ['CHANGELOG.md', 'README.md', '.turbo/**', 'dist/**', '.weapp-vite/**'],
}, {
  ...miniProgramRuntimeRecommended,
  name: 'md3e/mini-program-runtime',
  ignores: ['src/**/{web,tests,__tests__,__mocks__}/**', 'src/**/*.{web,test,spec,config}.**', 'src/**/*.config.*'],
})
