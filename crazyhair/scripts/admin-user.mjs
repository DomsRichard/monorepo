#!/usr/bin/env node
// Crée un compte admin, ou change son mot de passe s'il existe déjà.
//
//   En local    :  node scripts/admin-user.mjs franziska
//   Sur Coolify :  Terminal du conteneur crazyhair-qa / crazyhair-prd, puis la même commande
//
// Le mot de passe est demandé au clavier (jamais en argument : il finirait dans l'historique).
// Pour supprimer un compte :  node scripts/admin-user.mjs franziska --delete
import 'dotenv/config'
import { randomBytes, scrypt } from 'node:crypto'
import { createInterface } from 'node:readline'
import pg from 'pg'

// ⚠️ Même format que server/utils/password.ts : scrypt$N$r$p$sel$hash
const N = 16384, R = 8, P = 1, KEYLEN = 64

function hash(password) {
  const salt = randomBytes(16)
  return new Promise((resolve, reject) =>
    scrypt(password.normalize('NFKC'), salt, KEYLEN, { N, r: R, p: P, maxmem: 64 * 1024 * 1024 }, (err, key) =>
      err ? reject(err) : resolve(['scrypt', N, R, P, salt.toString('base64'), key.toString('base64')].join('$')),
    ),
  )
}

// Saisie masquée (rien ne s'affiche quand on tape)
function askHidden(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    rl._writeToOutput = (s) => { if (s.startsWith(question)) process.stdout.write(s) }
    rl.question(question, (answer) => { rl.close(); process.stdout.write('\n'); resolve(answer) })
  })
}

const username = (process.argv[2] ?? '').trim().toLowerCase()
const del = process.argv.includes('--delete')
if (!/^[a-z0-9._-]{3,50}$/.test(username)) {
  console.error('Usage : node scripts/admin-user.mjs <identifiant> [--delete]')
  console.error('Identifiant : 3 à 50 caractères, lettres minuscules, chiffres, . _ -')
  process.exit(1)
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL absente.')
  process.exit(1)
}

const db = new pg.Client({ connectionString: process.env.DATABASE_URL })
await db.connect()
try {
  if (del) {
    const { rowCount } = await db.query('DELETE FROM crazyhair.admin_user WHERE username = $1', [username])
    console.log(rowCount ? `Compte « ${username} » supprimé.` : `Aucun compte « ${username} ».`)
  } else {
    const pw = await askHidden('Mot de passe (12 caractères min.) : ')
    if (pw.length < 12) throw new Error('Trop court : 12 caractères minimum.')
    if ((await askHidden('Confirmer : ')) !== pw) throw new Error('Les deux mots de passe ne correspondent pas.')
    const { rows } = await db.query(
      `INSERT INTO crazyhair.admin_user (username, password_hash) VALUES ($1, $2)
       ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash
       RETURNING (xmax = 0) AS created`,
      [username, await hash(pw)],
    )
    console.log(rows[0].created ? `Compte « ${username} » créé.` : `Mot de passe de « ${username} » changé.`)
  }
} catch (err) {
  console.error('Erreur :', err.message)
  process.exitCode = 1
} finally {
  await db.end()
}
