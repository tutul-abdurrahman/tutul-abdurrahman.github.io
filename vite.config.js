import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: `${here}index.html`,
        work: `${here}work/index.html`,
        promptKit: `${here}prompt-kit/index.html`,
        demos: `${here}demos/index.html`,
        caseZappContact: `${here}case-study/zappcontact/index.html`,
        caseCentrum: `${here}case-study/centrum-hecht-opleidingen/index.html`,
        caseUniloop: `${here}case-study/uniloop/index.html`,
        caseRentFlow: `${here}case-study/rentflow/index.html`,
        casePromptKits: `${here}case-study/prompt-kits/index.html`,
        casePortfolioRebuild: `${here}case-study/portfolio-rebuild/index.html`,
        caseRayBox: `${here}case-study/raybox/index.html`,
        caseEarlierBases: `${here}case-study/earlier-bases/index.html`,
        caseCheckInConcept: `${here}case-study/check-in-concept/index.html`,
      },
    },
  },
})
