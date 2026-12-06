import { randomBytes } from 'node:crypto'

export default defineEventHandler((event) => {
    if (event.path.startsWith('/api') || event.path.startsWith('/manage')) return // api、管理画面は除外してよい

    const nonce = randomBytes(16).toString('base64')
    event.context.nonce = nonce
    const config = useRuntimeConfig()

    let scriptSrc = `script-src 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`
    if (config.public.env === 'local') {
        scriptSrc += ' ' + config.public.apiUrl
    }

    const policy = [
        `default-src 'self' 'nonce-${nonce}'`,
        scriptSrc,
        `script-src-attr 'unsafe-hashes' 'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='`, // NuxtImg用hash
        `connect-src 'self' https://*.google-analytics.com https://ep1.adtrafficquality.google https://*.google.com`,
        `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.google.com`,
        `img-src 'self' data: https://encrypted-tbn0.gstatic.com https://*.google.com`,
        `font-src 'self' https://fonts.gstatic.com`,
        `frame-src 'self' https://syndicatedsearch.goog`,
    ].join('; ')

    setResponseHeader(event, 'Content-Security-Policy-Report-Only', policy)
})
