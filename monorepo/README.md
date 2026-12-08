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

### Étape 4 — Mettre les sites en ligne (Coolify)
Sans cette étape, le pipeline construit et publie les images, mais ne déploie
sur aucun serveur (il l'indique dans les logs).

Avec Coolify :
1. Dans GitHub, **ton profil → Packages → toto → Package settings → Change visibility → Public**
   (pareil pour `titi`), pour que Coolify puisse télécharger les images sans identifiants.
2. Dans Coolify : un projet `monorepo` avec deux environnements `qa` et `prd`.
3. Dans chaque environnement, **+ New → Docker Image** :
   - qa : `ghcr.io/<ton-compte>/toto:qa` et `ghcr.io/<ton-compte>/titi:qa`
   - prd : `ghcr.io/<ton-compte>/toto:prd` et `ghcr.io/<ton-compte>/titi:prd`
   Port exposé : **80**. Donne-leur un domaine, puis **Deploy** une première fois.
4. Coolify → **Keys & Tokens → API tokens** : crée un jeton avec la permission *deploy*.
   GitHub → **Settings → Secrets and variables → Actions → New repository secret** :
   `COOLIFY_TOKEN` = ce jeton.
5. Dans chaque appli Coolify, onglet **Webhooks** : copie l'URL **Deploy Webhook**.
   GitHub → **Settings → Environments → qa → Add environment secret** :
   - `DEPLOY_HOOK_TOTO` = webhook de toto (qa)
   - `DEPLOY_HOOK_TITI` = webhook de titi (qa)
   Puis dans l'environnement `prd`, les mêmes noms avec les webhooks des applis prd.

> Ton Coolify doit être joignable depuis Internet (GitHub appelle son URL).

## Tester le circuit
1. Modifie `toto/index.html` (change le titre), commit sur `main`.
2. Onglet **Actions** : seul `toto` est construit, puis déployé en QA.
3. Le job `deploy-prd` passe en **Waiting** → **Review deployments → Approve**.
4. La PRD affiche la même version (le SHA du commit est affiché sur la page).

## Ajouter une appli
1. Crée un dossier `tata/` avec un `Dockerfile`.
2. Dans `ci-cd.yml`, ajoute `tata: tata/**` sous `filters:`.
3. (Si déploiement) ajoute les secrets `DEPLOY_HOOK_TATA` dans `qa` et `prd`.
