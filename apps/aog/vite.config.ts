import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

// 예전 원본 사진 폴더(얼굴·번호판 안 흐린 사진)는 새 사이트에서 쓰지 않으니
// 저장소에 남아 있더라도 배포 결과에는 들어가지 않게 지웁니다.
const dropOldPhotos = () => ({
  name: 'drop-old-photos',
  closeBundle() {
    for (const dir of ['photo', 'securities']) {
      rmSync(resolve(__dirname, 'dist', dir), { recursive: true, force: true })
    }
  },
})


// 검색 로봇은 화면을 그리는 스크립트를 늦게 읽거나 안 읽으므로, 첫 화면 글을 HTML에 미리 넣습니다.
// 손님 화면에서는 React가 뜨면서 같은 내용으로 다시 그립니다.
const prerenderNewHome = (): Plugin => ({
  name: 'prerender-newhome',
  apply: 'build',
  transformIndexHtml(html) {
    const markup = readFileSync(resolve(__dirname, 'src/pages/newhome.html'), 'utf8')
    if (!html.includes('<!--newhome-->')) throw new Error('index.html에 <!--newhome--> 자리가 없습니다')
    return html.replace('<!--newhome-->', () => `<div class="aog-new">${markup}</div>`)
  },
})

export default defineConfig({
  plugins: [react(), dropOldPhotos(), prerenderNewHome()],
  publicDir: 'public',
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
})
