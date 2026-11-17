import type { Messages } from "../../messages.ts";
import type source from "../en/settings.ts";

export default {
  kicker: "A tu manera",
  title: "Ajustes",
  look: {
    title: "Aspecto y sonido",
    language: "Idioma",
    deviceLanguage: "Idioma del dispositivo",
    theme: "Tema",
    system: "Sistema",
    light: "Papel",
    dark: "Noche kraft",
    sound: "Efectos de sonido",
    soundDescription: "Toques de lápiz, pinceladas y una pequeña fanfarria.",
    volume: "Volumen",
    animations: "Animaciones",
    animationsDescription: "Confeti, saltitos y meneos.",
  },
  playing: {
    title: "Mientras juegas",
    highlight: "Resaltar casillas relacionadas",
    highlightDescription:
      "La fila, la columna y las casillas que comparten el número o el color seleccionados.",
    conflicts: "Mostrar reglas rotas",
    conflictsDescription:
      "Marca al momento números, colores o pares repetidos. Nunca te dice si un valor es correcto.",
    pairMatrix: "Registro de pares",
    pairMatrixDescription: "Una cuadrícula con cada combinación de número y color ya colocada.",
    shapes: "Formas de color",
    shapesDescription:
      "Añade una forma a cada color, para personas con dificultades para distinguir colores.",
    awake: "Mantener la pantalla encendida",
    awakeDescription:
      "Evita que la pantalla se apague mientras juegas, pero no en pausa. Si el dispositivo lo permite.",
    keyboard: "Distribución del teclado",
    keyboardDescription:
      "Los colores usan la fila superior de letras y los números la fila de dígitos, según su posición física. Solo cambia las teclas que se muestran en el teclado del juego.",
    keyboardAuto: "Auto",
  },
  dedication: "Para Tupu, un gato muy bueno. 🐾",
  sync: {
    pending_one: "{{count}} cambio pendiente de sincronizar.",
    pending_other: "{{count}} cambios pendientes de sincronizar.",
    synced: "Todo está sincronizado.",
    syncing: "Sincronizando…",
    offline: "Sin conexión. {{waiting}}",
    expired: "Tu sesión ha caducado. Vuelve a entrar para sincronizar. {{waiting}}",
    lastSync: "{{waiting}} Última sincronización a las {{time}}.",
  },
  account: {
    title: "Cuenta",
    guest:
      "Estás jugando como invitado: tus partidas se quedan en este dispositivo. Entra para sincronizarlas y aparecer en las clasificaciones.",
    signIn: "Entrar",
    signedInAs: "Has entrado como <b>{{name}}</b> ({{email}}).",
    signInAgain: "Volver a entrar",
    syncNow: "Sincronizar ahora",
    signOut: "Salir",
    confirmTitle: "¿Salir de todos modos?",
    confirmBody_one:
      "{{count}} cambio aún no ha llegado al servidor. Al salir se borran las partidas de este dispositivo, así que se perdería.",
    confirmBody_other:
      "{{count}} cambios aún no han llegado al servidor. Al salir se borran las partidas de este dispositivo, así que se perderían.",
    stay: "Seguir dentro",
  },
  passkey: {
    exists: "Este dispositivo ya tiene una llave de acceso para Tupu.",
    failed:
      "No se guardó ninguna llave de acceso. Si sigue fallando, sal y vuelve a entrar primero con un código.",
    saved: "Llave de acceso guardada. Úsala la próxima vez que entres.",
    pitch:
      "Entra con tu huella, tu cara o el bloqueo de pantalla en lugar de un código por correo.",
    waiting: "Esperando…",
    add: "Añadir una llave de acceso",
  },
  rename: {
    placeholder: "Cambiar el nombre de {{name}}",
    label: "Nombre nuevo",
    submit: "Cambiar",
    done: "Nombre cambiado.",
    offline: "Cambiar el nombre necesita conexión. Inténtalo de nuevo cuando estés en línea.",
  },
  install: {
    title: "Instalar y jugar sin conexión",
    ready:
      "Este dispositivo tiene todo lo necesario: puedes jugar sin conexión y tus partidas se sincronizarán después.",
    pending: "Cuando la app termine de cargarse una vez, seguirá funcionando sin conexión.",
    installed: "Instalada en este dispositivo.",
    install: "Instalar Tupu",
    apple: "En iPhone o iPad: toca Compartir y luego Añadir a pantalla de inicio.",
    browser:
      "Abre el menú del navegador y elige Instalar aplicación o Añadir a pantalla de inicio.",
  },
} satisfies Messages<typeof source>;
