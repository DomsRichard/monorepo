// Pages /admin/* : redirige vers la connexion si la session admin est absente
export default defineNuxtRouteMiddleware(() => {
  const { loggedIn } = useUserSession()
  if (!loggedIn.value) return navigateTo(useLocalePath()('/admin/login'))
})
