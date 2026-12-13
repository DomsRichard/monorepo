# Photos de départ des prestations

Photos d'illustration importées **une seule fois** dans la base au démarrage du serveur
(`server/plugins/seed-photos.ts`, marqueur `app_flag.seed_photos_v1`). Ensuite, elles se gèrent
dans l'admin (Prestations) : les supprimer ne les fait pas revenir.

- Source : [Unsplash](https://unsplash.com), photos gratuites sous la
  [licence Unsplash](https://unsplash.com/license) (usage commercial autorisé, crédit non obligatoire).
- Auteur et page de chaque photo : `manifest.json` (`credit`).
- Choix : pas de visage mis en avant (mains, ciseaux, cheveux, personnes de dos ou de profil).
- Format : WebP, grande image max 1600 px (`*.webp`) + miniature max 640 px (`*.thumb.webp`).
