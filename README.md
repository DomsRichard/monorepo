# Monorepo d'entraînement (façon HFR)

Un seul dépôt, plusieurs applis, un pipeline QA → PRD.

```
.
├── .github/workflows/ci-cd.yml   ← le pipeline
├── toto/                          ← appli 1 (Dockerfile + page)
└── titi/                          ← appli 2 (Dockerfile + page)
```

## Ce qui se passe à chaque `git push` sur `main`

1. **changes** : GitHub regarde quels dossiers ont changé (`toto/`, `titi/`).
2. **build** : pour chaque appli modifiée, il construit l'image Docker et la pousse sur
   `ghcr.io/<ton-compte>/<appli>` avec les tags `<sha-du-commit>` et `qa`.
3. **deploy-qa** : déploiement automatique en QA.
4. **deploy-prd** : le pipeline **s'arrête et attend ton feu vert**. Après validation,
   l'image *exacte* testée en QA reçoit le tag `prd` et part en production.

Le pipeline peut aussi être lancé à la main : onglet **Actions → CI/CD → Run workflow**.

---

## Mise en route

### Étape 1 — Créer le dépôt
1. https://github.com/new → nom `monorepo` (ou ce que tu veux).
2. **Public** conseillé : la validation manuelle avant PRD (étape 3) est gratuite
   uniquement sur les dépôts publics.
3. Ne coche rien d'autre → **Create repository**.

### Étape 2 — Envoyer les fichiers
Sur la page du dépôt vide : lien **uploading an existing file**, puis glisse-dépose
le **contenu** du dossier `monorepo` (les dossiers `.github`, `toto`, `titi` et ce README).
Clique **Commit changes**. Ça lance déjà le pipeline (onglet **Actions**).

> Vérifie que `.github/workflows/ci-cd.yml` est bien présent dans le dépôt :
> sans lui, aucun pipeline.

### Étape 3 — Créer les environnements QA et PRD
**Settings → Environments → New environment** :
- `qa` : rien à configurer.
- `prd` : coche **Required reviewers** et ajoute-toi. C'est ce qui bloque la PRD
  jusqu'à ton clic sur **Approve** (comme le passage QA → PRD chez HFR).

### Étape 4 — (Optionnel) Mettre les sites en ligne
Sans cette étape, le pipeline construit et publie les images, mais ne déploie
sur aucun serveur (il l'indique dans les logs).

Exemple avec Render (offre gratuite) :
1. Dans GitHub, **ton profil → Packages → toto → Package settings → Change visibility → Public**
   (pareil pour `titi`), pour que Render puisse télécharger l'image.
2. Sur Render : **New → Web Service → Existing image**, image `ghcr.io/<ton-compte>/toto:qa`, port **80**.
   Nomme-le `toto-qa`. Refais-le pour `toto-prd` (tag `prd`), `titi-qa`, `titi-prd`.
3. Dans chaque service Render : **Settings → Deploy Hook** → copie l'URL.
4. Dans GitHub : **Settings → Environments → qa → Add environment secret** :
   - `DEPLOY_HOOK_TOTO` = hook de `toto-qa`
   - `DEPLOY_HOOK_TITI` = hook de `titi-qa`
   Et dans l'environnement `prd`, les mêmes noms avec les hooks de `toto-prd` et `titi-prd`.

## Tester le circuit
1. Modifie `toto/index.html` (change le titre), commit sur `main`.
2. Onglet **Actions** : seul `toto` est construit, puis déployé en QA.
3. Le job `deploy-prd` passe en **Waiting** → **Review deployments → Approve**.
4. La PRD affiche la même version (le SHA du commit est affiché sur la page).

## Ajouter une appli
1. Crée un dossier `tata/` avec un `Dockerfile`.
2. Dans `ci-cd.yml`, ajoute `tata: tata/**` sous `filters:`.
3. (Si déploiement) ajoute les secrets `DEPLOY_HOOK_TATA` dans `qa` et `prd`.
