const esbuild = require('esbuild')
const path = require('path')

const isDev = process.argv.includes('--watch')

const buildOptions = {
  entryPoints: [
    'electron/main.ts',
    'electron/preload.ts',
  ],
  bundle: true,
  platform: 'node',
  target: 'node20',
  outdir: 'dist/electron',
  external: ['electron', 'electron-store'],
  format: 'cjs',
  sourcemap: isDev,
}

if (isDev) {
  esbuild.context(buildOptions).then(ctx => {
    ctx.watch()
    console.log('Watching electron files...')
  })
} else {
  esbuild.build(buildOptions).then(() => {
    console.log('Electron build complete')
  })
}
