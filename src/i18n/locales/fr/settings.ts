import type { Messages } from "../../messages.ts";
import type source from "../en/settings.ts";

export default {
  kicker: "À ta façon",
  title: "Réglages",
  look: {
    title: "Apparence et son",
    language: "Langue",
    deviceLanguage: "Langue de l'appareil",
    theme: "Thème",
    system: "Système",
    light: "Papier",
    dark: "Nuit kraft",
    sound: "Effets sonores",
    soundDescription: "Petits coups de crayon, coups de pinceau et une petite fanfare.",
    volume: "Volume",
    animations: "Animations",
    animationsDescription: "Confettis, rebonds et frétillements.",
  },
  playing: {
    title: "Pendant la partie",
    highlight: "Surligner les cases liées",
    highlightDescription:
      "La ligne, la colonne et les cases qui partagent le chiffre ou la couleur sélectionnés.",
    conflicts: "Montrer les règles enfreintes",
    conflictsDescription:
      "Entoure tout de suite les chiffres, couleurs ou paires répétés. Ça ne dit jamais si une valeur est juste.",
    pairMatrix: "Suivi des paires",
    pairMatrixDescription: "Une grille de toutes les combinaisons chiffre-couleur déjà posées.",
    shapes: "Formes des couleurs",
    shapesDescription:
      "Ajoute une forme à chaque couleur, pour les troubles de la vision des couleurs.",
    awake: "Garder l'écran allumé",
    awakeDescription:
      "Empêche l'écran de se mettre en veille pendant une partie, mais pas en pause. Si l'appareil le permet.",
    keyboard: "Disposition du clavier",
    keyboardDescription:
      "Les couleurs utilisent la rangée de lettres du haut et les chiffres la rangée des chiffres, selon la position physique. Ça change seulement les touches affichées sur le pavé.",
    keyboardAuto: "Auto",
  },
  dedication: "Pour Tupu, un très bon chat. 🐾",
  sync: {
    pending_one: "{{count}} modification en attente de synchronisation.",
    pending_other: "{{count}} modifications en attente de synchronisation.",
    synced: "Tout est synchronisé.",
    syncing: "Synchronisation…",
    offline: "Hors ligne. {{waiting}}",
    expired: "Ta session a expiré. Reconnecte-toi pour synchroniser. {{waiting}}",
    lastSync: "{{waiting}} Dernière synchro à {{time}}.",
  },
  account: {
    title: "Compte",
    guest:
      "Tu joues en invité : tes parties restent sur cet appareil. Connecte-toi pour les synchroniser et rejoindre les classements.",
    signIn: "Se connecter",
    signedInAs: "Connecté en tant que <b>{{name}}</b> ({{email}}).",
    signInAgain: "Se reconnecter",
    syncNow: "Synchroniser",
    signOut: "Se déconnecter",
    confirmTitle: "Se déconnecter quand même ?",
    confirmBody_one:
      "{{count}} modification n'a pas encore atteint le serveur. Se déconnecter supprime les parties de cet appareil, elle serait donc perdue.",
    confirmBody_other:
      "{{count}} modifications n'ont pas encore atteint le serveur. Se déconnecter supprime les parties de cet appareil, elles seraient donc perdues.",
    stay: "Rester connecté",
  },
  passkey: {
    exists: "Cet appareil a déjà une clé d'accès pour Tupu.",
    failed:
      "Aucune clé d'accès n'a été enregistrée. Si ça continue, déconnecte-toi puis reconnecte-toi d'abord avec un code.",
    saved: "Clé d'accès enregistrée. Utilise-la à ta prochaine connexion.",
    pitch:
      "Connecte-toi avec ton empreinte, ton visage ou le verrouillage de ton écran au lieu d'un code par e-mail.",
    waiting: "En attente…",
    add: "Ajouter une clé d'accès",
  },
  rename: {
    placeholder: "Renommer {{name}}",
    label: "Nouveau nom",
    submit: "Renommer",
    done: "Nom changé.",
    offline: "Changer de nom demande une connexion. Réessaie une fois en ligne.",
  },
  install: {
    title: "Installer et jouer hors ligne",
    ready:
      "Cet appareil a tout ce qu'il faut : tu peux jouer sans connexion et tes parties se synchroniseront plus tard.",
    pending: "Une fois l'application entièrement chargée, elle fonctionne sans connexion.",
    installed: "Installé sur cet appareil.",
    install: "Installer Tupu",
    apple: "Sur iPhone ou iPad : touche Partager, puis Sur l'écran d'accueil.",
    browser:
      "Ouvre le menu de ton navigateur et choisis Installer l'application ou Ajouter à l'écran d'accueil.",
  },
} satisfies Messages<typeof source>;
