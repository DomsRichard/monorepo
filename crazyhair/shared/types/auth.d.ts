// Contenu de la session admin (cookie chiffré par nuxt-auth-utils)
declare module '#auth-utils' {
  interface User {
    id: number
    username: string
  }
}

export {}
