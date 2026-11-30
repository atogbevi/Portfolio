export function useReveal() {
  const root = ref<HTMLElement | null>(null)
  const shown = ref(true)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const node = root.value
    if (!node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') return

    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) return

    shown.value = false
    observer = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return
      shown.value = true
      observer?.disconnect()
      observer = null
    }, { threshold: 0.18 })
    observer.observe(node)
  })

  onUnmounted(() => observer?.disconnect())

  return { root, shown }
}
