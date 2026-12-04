const canonicalOrigin = 'https://millionlaugh.com'

export function usePageSeo(title: string, description: string) {
  const route = useRoute()
  const canonicalUrl = computed(() => {
    const path = route.path === '/'
      ? '/'
      : `/${route.path.split('/').filter(Boolean).join('/')}/`

    return new URL(path, canonicalOrigin).href
  })

  useSeoMeta({
    title,
    description,
  })

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
  })
}
