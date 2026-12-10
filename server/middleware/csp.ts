import { randomBytes } from 'node:crypto'

export default defineEventHandler((event) => {
    if (event.path.startsWith('/api') || event.path.startsWith('/manage')) return // api、管理画面は除外してよい

    const nonce = randomBytes(16).toString('base64')
    event.context.nonce = nonce
    const config = useRuntimeConfig()
    const defaultSrc = `'self' https://*.google.com`

    let connectSrc = `${defaultSrc} https://*.google-analytics.com https://ep1.adtrafficquality.google https://*.clarity.ms`
    if (config.public.env === 'local') {
        connectSrc += ' ' + config.public.apiUrl
    }

    const policy = [
        `default-src 'self' 'nonce-${nonce}'`,
        `script-src 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`,
        `script-src-attr 'unsafe-hashes' 'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='`, // NuxtImg用hash
        `connect-src ${connectSrc}`,
        `style-src ${defaultSrc} 'unsafe-inline' https://fonts.googleapis.com`,
        `img-src ${defaultSrc} data: https://encrypted-tbn0.gstatic.com https://pagead2.googlesyndication.com https://ep1.adtrafficquality.google`,
        `font-src 'self' https://fonts.gstatic.com`,
        `frame-src ${defaultSrc} https://syndicatedsearch.goog https://googleads.g.doubleclick.net https://ep2.adtrafficquality.google`,
    ].join('; ')

    setResponseHeader(event, 'Content-Security-Policy', policy)
})
