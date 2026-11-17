import type { Messages } from "../../messages.ts";
import type source from "../en/ui.ts";

export default {
  loading: "Cargando",
  error: {
    title: "Algo se ha roto.",
    retry: "Reintentar",
    backHome: "Volver al inicio",
  },
  notFound: "Esta hoja no está en el cuaderno.",
  elsewhere: {
    moved: "Tupu se ha pasado a otra ventana",
    open: "Tupu está abierto en otra ventana",
    body: "Tus puzles viven en una sola base de datos en este dispositivo, y solo una ventana puede usarla a la vez.",
    switching: "Cambiando…",
    useHere: "Usar Tupu aquí",
  },
  pwa: {
    update: "Hay una versión nueva lista. Tu progreso está guardado.",
    reload: "Recargar",
    offline:
      "Sin conexión. Sigue jugando: tus partidas se sincronizan en cuanto vuelvas a tener conexión.",
    offlineReady:
      "Listo para jugar sin conexión. Tus partidas se sincronizan cuando vuelvas a conectarte.",
  },
  validation: {
    email: "Escribe un correo electrónico válido.",
    nameRequired: "Elige un nombre.",
    nameTooLong: "24 caracteres como máximo.",
  },
} satisfies Messages<typeof source>;
