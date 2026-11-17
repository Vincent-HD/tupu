import type { Messages } from "../../messages.ts";
import type source from "../en/login.ts";

export default {
  failure: {
    INVALID_OTP: "Ese código no es correcto. Revisa el correo y vuelve a intentarlo.",
    OTP_EXPIRED: "Ese código ha caducado. Pide uno nuevo.",
    TOO_MANY_ATTEMPTS: "Demasiados intentos con ese código. Pide uno nuevo.",
    AUTH_CANCELLED:
      "No se usó ninguna llave de acceso. Inténtalo otra vez o entra con un código por correo.",
    ERROR_CEREMONY_ABORTED: "Se cerró la ventana de la llave de acceso. Inténtalo cuando quieras.",
    AUTHENTICATION_FAILED:
      "Esa llave de acceso no está vinculada a ninguna cuenta de Tupu. Usa un código por correo.",
    PASSKEY_NOT_FOUND:
      "Esa llave de acceso no está vinculada a ninguna cuenta de Tupu. Usa un código por correo.",
    ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED:
      "Este dispositivo ya tiene una llave de acceso para Tupu.",
    NETWORK: "No se pudo conectar con Tupu. Inténtalo de nuevo.",
    offline:
      "Tupu no puede conectar con su servidor. Para entrar hace falta conexión; para jugar, no.",
    unknown: "Algo ha salido mal. Inténtalo de nuevo.",
  },
  guest: "Jugar sin cuenta",
  noPassword:
    "Sin contraseña. Entra con un código que te llega por correo o con una llave de acceso: tu huella, tu cara o el bloqueo de pantalla.",
  email: {
    eyebrow: "Bienvenido",
    title: "Entrar",
    body: "Sincroniza tus partidas entre dispositivos y aparece en las clasificaciones. Las partidas que ya jugaste en este dispositivo pasan a tu cuenta.",
    placeholder: "tu@ejemplo.com",
    label: "Correo electrónico",
    sending: "Enviando…",
    send: "Envíame un código",
    or: "o",
    waitingPasskey: "Esperando tu llave de acceso…",
    passkey: "Entrar con una llave de acceso",
  },
  code: {
    eyebrow: "Revisa tu correo",
    title: "Escribe tu código",
    body: "Hemos enviado un código de 6 cifras a <b>{{email}}</b>. Vale durante 10 minutos.",
    label: "Código",
    checking: "Comprobando…",
    submit: "Entrar",
    sending: "Enviando…",
    sent: "Código nuevo enviado",
    resend: "Enviar un código nuevo",
    otherEmail: "Usar otro correo",
  },
  name: {
    eyebrow: "Eres nuevo",
    title: "Elige un nombre",
    body: "Aparece en la clasificación. Puedes cambiarlo luego en Ajustes.",
    label: "Nombre visible",
    saving: "Guardando…",
    submit: "Continuar",
  },
  passkey: {
    eyebrow: "Una cosa más",
    title: "¿Guardar una llave de acceso?",
    body: "La próxima vez, entra con tu huella, tu cara o el bloqueo de pantalla en lugar de esperar un correo.",
    waiting: "Esperando tu llave de acceso…",
    save: "Guardar una llave de acceso",
    later: "Ahora no",
  },
} satisfies Messages<typeof source>;
