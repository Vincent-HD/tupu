import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Predicate, Schema } from "effect";
import { useState, type ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { DisplayName, Email } from "../../api/rpc.ts";
import { Icon } from "../components/icons.tsx";
import { Button, Card, FieldError } from "../components/ui.tsx";
import { accountQuery, actions } from "../queries.ts";

const knownFailures = [
  "INVALID_OTP",
  "OTP_EXPIRED",
  "TOO_MANY_ATTEMPTS",
  "AUTH_CANCELLED",
  "ERROR_CEREMONY_ABORTED",
  "AUTHENTICATION_FAILED",
  "PASSKEY_NOT_FOUND",
  "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
  "NETWORK",
] as const;

const isKnownFailure = (code: string): code is (typeof knownFailures)[number] =>
  knownFailures.some((known) => known === code);

// Server messages are English, so only failures with a known code are shown in
// the player's language; anything else gets a generic message.
const failureMessage = (t: TFunction<"login">, error: unknown) => {
  if (Predicate.isTagged(error, "AuthFailed") && Predicate.hasProperty(error, "code")) {
    const code = String(error.code);
    if (isKnownFailure(code)) return t(`failure.${code}`);
    const message = Predicate.hasProperty(error, "message") ? String(error.message) : "";
    // Browser passkey errors arrive with their own codes but this one message.
    if (message === "Auth cancelled") return t("failure.AUTH_CANCELLED");
  }
  if (Predicate.isTagged(error, "RpcClientError")) return t("failure.offline");
  return t("failure.unknown");
};

const inputClass =
  "h-12 w-full rounded-xl border-[2.5px] border-ink bg-card px-3 font-bold shadow-hard-sm outline-none focus-visible:ring-4 focus-visible:ring-marker";

const nameFromEmail = (email: string) => (email.split("@")[0] ?? "").slice(0, 24);

const Failure = (props: { readonly error: unknown }) => {
  const { t } = useTranslation("login");
  return props.error ? (
    <p role="alert" className="mt-4 flex items-start gap-2 font-bold text-danger">
      <Icon name="x" className="mt-1 shrink-0" /> {failureMessage(t, props.error)}
    </p>
  ) : null;
};

const Heading = (props: {
  readonly eyebrow: string;
  readonly title: string;
  readonly children: ReactNode;
}) => (
  <>
    <p className="text-sm font-bold tracking-[0.2em] text-ink-soft uppercase">{props.eyebrow}</p>
    <h1 className="mt-1 font-display text-3xl font-extrabold">{props.title}</h1>
    <p className="mt-2 text-sm text-ink-soft">{props.children}</p>
  </>
);

const TextLink = (props: { readonly onClick: () => void; readonly children: ReactNode }) => (
  <button
    type="button"
    className="mt-3 w-full cursor-pointer text-sm font-bold underline"
    onClick={props.onClick}
  >
    {props.children}
  </button>
);

type Step =
  | { readonly kind: "email" }
  | { readonly kind: "code"; readonly email: string }
  | { readonly kind: "passkey" };

export const LoginPage = () => {
  const navigate = useNavigate();
  const account = useQuery(accountQuery);
  const [step, setStep] = useState<Step>({ kind: "email" });
  const queryClient = useQueryClient();
  // The root route checks the stored account, so it must be fresh before leaving.
  const done = () =>
    void queryClient
      .invalidateQueries({ queryKey: accountQuery.queryKey })
      .then(() => navigate({ to: "/" }));

  // A brand-new account picks its name first, even after a reload.
  if (account.data && account.data.name === "")
    return (
      <Shell>
        <NameStep email={account.data.email} onDone={() => setStep({ kind: "passkey" })} />
      </Shell>
    );

  return (
    <Shell guest={account.data === null && step.kind === "email"}>
      {step.kind === "email" && (
        <EmailStep onSent={(email) => setStep({ kind: "code", email })} onSignedIn={done} />
      )}
      {step.kind === "code" && (
        <CodeStep
          email={step.email}
          onSignedIn={(signedIn) => {
            if (signedIn.name !== "") done();
          }}
          onBack={() => setStep({ kind: "email" })}
        />
      )}
      {step.kind === "passkey" && <PasskeyStep onDone={done} />}
    </Shell>
  );
};

const Shell = (props: { readonly children: ReactNode; readonly guest?: boolean }) => {
  const { t } = useTranslation("login");
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 pt-6">
      <Card className="ruled w-full p-6" tilt="left">
        <span className="tape -top-3 left-10" />
        {props.children}
      </Card>
      {props.guest && (
        <Link to="/" className="font-bold underline">
          {t("guest")}
        </Link>
      )}
      <p className="px-4 text-center text-sm text-ink-soft">{t("noPassword")}</p>
    </div>
  );
};

const EmailStep = (props: {
  readonly onSent: (email: string) => void;
  readonly onSignedIn: () => void;
}) => {
  const { t } = useTranslation("login");
  const send = useMutation({
    mutationFn: actions.sendCode,
    onSuccess: (_, email) => props.onSent(email),
  });
  const passkey = useMutation({
    mutationFn: actions.signInWithPasskey,
    onSuccess: props.onSignedIn,
  });
  const form = useForm({
    defaultValues: { email: "" },
    validators: { onSubmit: Schema.toStandardSchemaV1(Schema.Struct({ email: Email })) },
    onSubmit: ({ value }) => {
      passkey.reset();
      send.mutate(value.email.trim().toLowerCase());
    },
  });
  const busy = send.isPending || passkey.isPending;
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void form.handleSubmit();
        }}
      >
        <Heading eyebrow={t("email.eyebrow")} title={t("email.title")}>
          {t("email.body")}
        </Heading>
        <form.Field name="email">
          {(field) => (
            <div className="mt-4">
              <input
                type="email"
                value={field.state.value}
                autoFocus
                autoComplete="email"
                placeholder={t("email.placeholder")}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                aria-label={t("email.label")}
                className={inputClass}
              />
              <FieldError message={field.state.meta.errors[0]?.message} />
            </div>
          )}
        </form.Field>
        <Button
          type="submit"
          tone="ink"
          size="lg"
          icon="mail"
          className="mt-5 w-full"
          disabled={busy}
        >
          {send.isPending ? t("email.sending") : t("email.send")}
        </Button>
      </form>
      <div className="my-4 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-ink-soft uppercase">
        <span className="h-0.5 flex-1 bg-ink/20" /> {t("email.or")}{" "}
        <span className="h-0.5 flex-1 bg-ink/20" />
      </div>
      <Button
        tone="paper"
        size="lg"
        icon="key"
        className="w-full"
        disabled={busy}
        onClick={() => {
          send.reset();
          passkey.mutate();
        }}
      >
        {passkey.isPending ? t("email.waitingPasskey") : t("email.passkey")}
      </Button>
      <Failure error={send.error ?? passkey.error} />
    </>
  );
};

const CodeStep = (props: {
  readonly email: string;
  readonly onSignedIn: (account: { readonly name: string }) => void;
  readonly onBack: () => void;
}) => {
  const { t } = useTranslation("login");
  const verify = useMutation({ mutationFn: actions.verifyCode, onSuccess: props.onSignedIn });
  const resend = useMutation({ mutationFn: actions.sendCode });
  const form = useForm({
    defaultValues: { code: "" },
    onSubmit: ({ value }) => verify.mutate({ email: props.email, code: value.code.trim() }),
  });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <Heading eyebrow={t("code.eyebrow")} title={t("code.title")}>
        <Trans
          t={t}
          i18nKey="code.body"
          values={{ email: props.email }}
          components={{ b: <span className="font-bold text-ink" /> }}
        />
      </Heading>
      <form.Field name="code">
        {(field) => (
          <input
            value={field.state.value}
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            placeholder="123456"
            onBlur={field.handleBlur}
            onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
            aria-label={t("code.label")}
            className={`${inputClass} mt-4 text-center text-2xl tracking-[0.5em]`}
          />
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.values.code.length === 6}>
        {(complete) => (
          <Button
            type="submit"
            tone="ink"
            size="lg"
            icon="check"
            className="mt-5 w-full"
            disabled={!complete || verify.isPending}
          >
            {verify.isPending ? t("code.checking") : t("code.submit")}
          </Button>
        )}
      </form.Subscribe>
      <TextLink
        onClick={() => {
          verify.reset();
          resend.mutate(props.email);
        }}
      >
        {resend.isPending
          ? t("code.sending")
          : resend.isSuccess
            ? t("code.sent")
            : t("code.resend")}
      </TextLink>
      <TextLink onClick={props.onBack}>{t("code.otherEmail")}</TextLink>
      <Failure error={verify.error ?? resend.error} />
    </form>
  );
};

const NameStep = (props: { readonly email: string; readonly onDone: () => void }) => {
  const { t } = useTranslation("login");
  const rename = useMutation({ mutationFn: actions.rename, onSuccess: props.onDone });
  const form = useForm({
    defaultValues: { name: nameFromEmail(props.email) },
    validators: { onChange: Schema.toStandardSchemaV1(Schema.Struct({ name: DisplayName })) },
    onSubmit: ({ value }) => rename.mutate(value.name.trim()),
  });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <Heading eyebrow={t("name.eyebrow")} title={t("name.title")}>
        {t("name.body")}
      </Heading>
      <form.Field name="name">
        {(field) => (
          <div className="mt-4">
            <input
              value={field.state.value}
              maxLength={24}
              autoFocus
              autoComplete="nickname"
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              aria-label={t("name.label")}
              className={inputClass}
            />
            <FieldError message={field.state.meta.errors[0]?.message} />
          </div>
        )}
      </form.Field>
      <Button
        type="submit"
        tone="ink"
        size="lg"
        icon="check"
        className="mt-5 w-full"
        disabled={rename.isPending}
      >
        {rename.isPending ? t("name.saving") : t("name.submit")}
      </Button>
      <Failure error={rename.error} />
    </form>
  );
};

const PasskeyStep = (props: { readonly onDone: () => void }) => {
  const { t } = useTranslation("login");
  const add = useMutation({ mutationFn: actions.addPasskey, onSuccess: props.onDone });
  return (
    <>
      <Heading eyebrow={t("passkey.eyebrow")} title={t("passkey.title")}>
        {t("passkey.body")}
      </Heading>
      <Button
        tone="ink"
        size="lg"
        icon="key"
        className="mt-5 w-full"
        disabled={add.isPending}
        onClick={() => add.mutate()}
      >
        {add.isPending ? t("passkey.waiting") : t("passkey.save")}
      </Button>
      <TextLink onClick={props.onDone}>{t("passkey.later")}</TextLink>
      <Failure error={add.error} />
    </>
  );
};
