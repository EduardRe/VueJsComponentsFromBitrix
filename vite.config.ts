import {defineConfig, loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import laravel from 'laravel-vite-plugin'
import path from 'path'
import basicSsl from '@vitejs/plugin-basic-ssl'

// https://vite.dev/config/
export default defineConfig(({mode}) :any  => {
    let env = loadEnv(mode, process.cwd(), '');

    // @ts-ignore
    return {
        plugins: [
            vue(),
            tailwindcss(),
            laravel({
                input: ['resources/js/app.js'],
                refresh: true,
                publicDirectory: env.PUBLIC_DIRECTORY,
                buildDirectory: env.BUILD_DIRECTORY,
                // port: Number(env.PORT),
            }),
            basicSsl({
                name: env.HOST,
                domains: [env.HOST],
                certDir: 'cert',
            }),
        ],
        server: {
            // важно для доступа извне ВМ
            host: '0.0.0.0',
            port: env.PORT,
            strictPort: true,
            https: env.PROTCOL === 'https',
            cors: true,
            origin: `${env.APP_URL}:${env.PORT}`,
            hmr: {
                host: env.HOST,
                port: env.PORT,
                protocol: env.PROTCOL === 'https' ? 'wss' : 'ws',
            },
        },
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './resources/js'),
            },
        },
    }
})
