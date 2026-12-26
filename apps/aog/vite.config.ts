import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { rmSync } from 'node:fs'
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

export default defineConfig({
  plugins: [react(), dropOldPhotos()],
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
