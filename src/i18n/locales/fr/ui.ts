import type { Messages } from "../../messages.ts";
import type source from "../en/ui.ts";

export default {
  loading: "Chargement",
  error: {
    title: "Quelque chose s'est déchiré.",
    retry: "Réessayer",
    backHome: "Retour à l'accueil",
  },
  notFound: "Cette page n'est pas dans le carnet.",
  elsewhere: {
    moved: "Tupu est passé dans une autre fenêtre",
    open: "Tupu est ouvert dans une autre fenêtre",
    body: "Tes grilles sont stockées dans une seule base de données sur cet appareil, et une seule fenêtre peut l'utiliser à la fois.",
    switching: "Bascule en cours…",
    useHere: "Utiliser Tupu ici",
  },
  pwa: {
    update: "Une nouvelle version est prête. Ta progression est enregistrée.",
    reload: "Recharger",
    offline: "Hors ligne. Continue à jouer : tes parties se synchronisent dès ton retour en ligne.",
    offlineReady:
      "Prêt à jouer hors ligne. Tes parties se synchronisent dès que tu te reconnectes.",
  },
  validation: {
    email: "Entre une adresse e-mail valide.",
    nameRequired: "Choisis un nom.",
    nameTooLong: "24 caractères maximum.",
  },
} satisfies Messages<typeof source>;
