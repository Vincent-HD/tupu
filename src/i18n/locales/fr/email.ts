import type { Messages } from "../../messages.ts";
import type source from "../en/email.ts";

export default {
  code: {
    subject: "{{otp}} est ton code Tupu",
    intro: "Ton code de connexion Tupu est",
    text: "Ton code de connexion Tupu est {{otp}}. Il expire dans 10 minutes. Si tu ne l'as pas demandé, ignore cet e-mail.",
    outro: "Il expire dans 10 minutes. Si tu ne l'as pas demandé, ignore cet e-mail.",
  },
} satisfies Messages<typeof source>;
