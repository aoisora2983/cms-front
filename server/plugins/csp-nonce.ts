const TARGET_SLOTS = ['head', 'bodyPrepend', 'body', 'bodyAppend'] as const

// nonceが付いてないscriptタグにnonceを付与する
const addNonce = (html: string, nonce: string): string =>
    html.replace(/<script(?![^>]*\bnonce=)([^>]*)>/gi, `<script nonce="${nonce}"$1>`)

export default defineNitroPlugin((nitroApp) => {
    // htmlレンダリング時に処理を差し込める
    nitroApp.hooks.hook('render:html', (html, { event }) => {
        const nonce = event?.context?.nonce as string | undefined
        if (!nonce) return

        for (const key of TARGET_SLOTS) {
            const slot = html[key]
            if (Array.isArray(slot)) {
                html[key] = slot.map(item => (typeof item === 'string' ? addNonce(item, nonce) : item))
            }
        }
    })
})
