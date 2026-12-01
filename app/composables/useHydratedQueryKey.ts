/**
 * Prerendered HTML has no URL query or hash. On a full load, Vue hydrates
 * elements whose structure matches that HTML and keeps their attributes.
 * Bump this key once after mount when the URL carries a query or a hash so
 * those elements are created again with the live route.
 */
export function useHydratedQueryKey() {
  const route = useRoute()
  const epoch = ref(0)

  onMounted(() => {
    if (Object.keys(route.query).length > 0 || route.hash) epoch.value = 1
  })

  return epoch
}
