// Envoi d'e-mails par SMTP (Gmail par défaut). Toute la configuration vient des variables
// d'environnement : en local le fichier .env, sur Coolify les "Environment Variables" de l'appli.
//
//   SMTP_HOST  serveur SMTP                    (défaut : smtp.gmail.com)
//   SMTP_PORT  port, 465 = SSL / 587 = STARTTLS (défaut : 465)
//   SMTP_USER  identifiant, ex. ton.adresse@gmail.com
//   SMTP_PASS  mot de passe d'application Gmail (16 lettres), jamais ton vrai mot de passe
//   MAIL_FROM  expéditeur affiché               (défaut : "CrazyHair <SMTP_USER>")
//   MAIL_TO    destinataire(s), séparés par des virgules
//
// Si SMTP_USER, SMTP_PASS ou MAIL_TO manque, l'envoi est simplement sauté (le site continue de marcher).
import nodemailer, { type Transporter } from 'nodemailer'

let transporter: Transporter | undefined

function mailConfig() {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const to = process.env.MAIL_TO
  if (!user || !pass || !to) return null

  const port = Number(process.env.SMTP_PORT ?? 465)
  return {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    user,
    pass,
    from: process.env.MAIL_FROM || `CrazyHair <${user}>`,
    to: to.split(',').map((a) => a.trim()).filter(Boolean),
  }
}

export async function sendMail(mail: { subject: string; text: string; html: string; replyTo?: string }) {
  const config = mailConfig()
  if (!config) {
    console.info('[mail] SMTP non configuré (SMTP_USER / SMTP_PASS / MAIL_TO) : e-mail non envoyé')
    return false
  }

  transporter ??= nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  })

  await transporter.sendMail({ from: config.from, to: config.to, ...mail })
  return true
}

/** Échappe le texte saisi par le visiteur avant de le mettre dans le HTML de l'e-mail */
export function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}
