import type { Messages } from "../../messages.ts";
import type source from "../en/shell.ts";

export default {
  home: "Inicio de Tupu",
  mainNav: "Principal",
  signIn: "Entrar",
  nav: {
    play: "Jugar",
    archive: "Archivo",
    stats: "Estadísticas",
    leaderboard: "Clasificación",
    rules: "Cómo jugar",
    settings: "Ajustes",
  },
  tab: {
    play: "Jugar",
    archive: "Archivo",
    stats: "Stats",
    leaderboard: "Ranking",
    rules: "Reglas",
    settings: "Ajustes",
  },
  sync: {
    expired: "Sesión caducada: vuelve a entrar para sincronizar",
    offline: "Sin conexión",
    offlinePending_one: "Sin conexión: {{count}} cambio pendiente",
    offlinePending_other: "Sin conexión: {{count}} cambios pendientes",
    syncing: "Sincronizando",
    waiting: "Pendiente de sincronizar",
    synced: "Todas las partidas sincronizadas",
  },
  theme: {
    toLight: "Cambiar al tema claro",
    toDark: "Cambiar al tema oscuro",
  },
  sound: {
    mute: "Silenciar sonidos",
    unmute: "Activar sonidos",
  },
  footer: {
    synced:
      "Tus partidas se guardan en este dispositivo y se sincronizan con tu cuenta cuando tienes conexión.",
    local:
      "Tus partidas se guardan en este dispositivo. Entra para sincronizarlas y aparecer en las clasificaciones.",
    dedication: "Para Tupu, un gato muy bueno. 🐾",
  },
} satisfies Messages<typeof source>;
