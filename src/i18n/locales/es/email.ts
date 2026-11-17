import type { Messages } from "../../messages.ts";
import type source from "../en/email.ts";

export default {
  code: {
    subject: "{{otp}} es tu código de Tupu",
    intro: "Tu código para entrar en Tupu es",
    text: "Tu código para entrar en Tupu es {{otp}}. Caduca en 10 minutos. Si no lo has pedido, ignora este correo.",
    outro: "Caduca en 10 minutos. Si no lo has pedido, ignora este correo.",
  },
} satisfies Messages<typeof source>;
