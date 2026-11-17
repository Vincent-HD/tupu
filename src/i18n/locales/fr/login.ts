import type { Messages } from "../../messages.ts";
import type source from "../en/login.ts";

export default {
  failure: {
    INVALID_OTP: "Ce code n'est pas le bon. Vérifie l'e-mail et réessaie.",
    OTP_EXPIRED: "Ce code a expiré. Demandes-en un nouveau.",
    TOO_MANY_ATTEMPTS: "Trop d'essais avec ce code. Demandes-en un nouveau.",
    AUTH_CANCELLED:
      "Aucune clé d'accès n'a été utilisée. Réessaie, ou connecte-toi avec un code par e-mail.",
    ERROR_CEREMONY_ABORTED: "La fenêtre de la clé d'accès a été fermée. Réessaie quand tu es prêt.",
    AUTHENTICATION_FAILED:
      "Cette clé d'accès n'est liée à aucun compte Tupu. Utilise un code par e-mail.",
    PASSKEY_NOT_FOUND:
      "Cette clé d'accès n'est liée à aucun compte Tupu. Utilise un code par e-mail.",
    ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED: "Cet appareil a déjà une clé d'accès pour Tupu.",
    NETWORK: "Impossible de joindre Tupu. Réessaie.",
    offline:
      "Tupu n'arrive pas à joindre son serveur. Se connecter demande une connexion, jouer non.",
    unknown: "Quelque chose s'est mal passé. Réessaie.",
  },
  guest: "Jouer sans compte",
  noPassword:
    "Pas de mot de passe. Connecte-toi avec un code envoyé par e-mail, ou avec une clé d'accès : ton empreinte, ton visage ou le verrouillage de ton écran.",
  email: {
    eyebrow: "Bienvenue",
    title: "Se connecter",
    body: "Synchronise tes parties entre tes appareils et rejoins les classements. Les parties déjà jouées sur cet appareil passent dans ton compte.",
    placeholder: "toi@exemple.com",
    label: "E-mail",
    sending: "Envoi…",
    send: "M'envoyer un code",
    or: "ou",
    waitingPasskey: "En attente de ta clé d'accès…",
    passkey: "Se connecter avec une clé d'accès",
  },
  code: {
    eyebrow: "Regarde tes e-mails",
    title: "Entre ton code",
    body: "On a envoyé un code à 6 chiffres à <b>{{email}}</b>. Il est valable 10 minutes.",
    label: "Code",
    checking: "Vérification…",
    submit: "Se connecter",
    sending: "Envoi…",
    sent: "Nouveau code envoyé",
    resend: "Envoyer un nouveau code",
    otherEmail: "Utiliser une autre adresse",
  },
  name: {
    eyebrow: "Nouveau ici",
    title: "Choisis un nom",
    body: "Il apparaît dans le classement. Tu pourras le changer plus tard dans les réglages.",
    label: "Nom affiché",
    saving: "Enregistrement…",
    submit: "Continuer",
  },
  passkey: {
    eyebrow: "Une dernière chose",
    title: "Enregistrer une clé d'accès ?",
    body: "La prochaine fois, connecte-toi avec ton empreinte, ton visage ou le verrouillage de ton écran au lieu d'attendre un e-mail.",
    waiting: "En attente de ta clé d'accès…",
    save: "Enregistrer une clé d'accès",
    later: "Pas maintenant",
  },
} satisfies Messages<typeof source>;
