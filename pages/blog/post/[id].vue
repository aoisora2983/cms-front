<script setup lang="ts">
const config = useRuntimeConfig()

if (config.public.googleAdSense != '') {
    useHead({
        meta: [
            {
                name: 'google-adsense-account',
                content: config.public.googleAdSense,
            },
            {
                property: 'og:type',
                content: 'article',
            },
        ],
        script: [
            {
                src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + config.public.googleAdSense,
                crossorigin: 'anonymous',
                async: true,
            },
        ],
    })
}
</script>

<template>
    <PageArticle />
</template>
