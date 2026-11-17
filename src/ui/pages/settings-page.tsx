import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Predicate, Schema } from "effect";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { DisplayName } from "../../api/rpc.ts";
import { languageNames, languages } from "../../i18n/languages.ts";
import type { Settings } from "../../services/settings.ts";
import type { SyncState } from "../../services/sync.ts";
import { accountQuery, actions, syncQuery } from "../queries.ts";
import {
  Button,
  Card,
  IconButton,
  Modal,
  Segmented,
  SectionTitle,
  Toggle,
} from "../components/ui.tsx";
import { useSettings } from "../hooks/use-settings.ts";
import { useSound } from "../hooks/use-sound.ts";
import { promptInstall, usePwa } from "../../pwa/pwa.ts";
import { detach } from "../detach.ts";

export const SettingsPage = () => {
  const { t } = useTranslation(["settings", "common"]);
  const settings = useSettings();
  const navigate = useNavigate();
  const updateSettings = useMutation({ mutationFn: actions.updateSettings });
  const update = updateSettings.mutate;
  const play = useSound();
  const set = (patch: Partial<Settings>) => {
    update(patch);
    play("tap");
  };
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <IconButton
          icon="back"
          label={t("common:action.backHome")}
          onClick={() => void navigate({ to: "/" })}
        />
        <SectionTitle kicker={t("kicker")}>{t("title")}</SectionTitle>
      </div>
      <div className="flex flex-col gap-6">
        <Card className="p-5">
          <p className="mb-3 font-display text-xl font-extrabold">{t("look.title")}</p>
          <div className="flex flex-col gap-3">
            <Segmented
              label={t("look.language")}
              value={settings.language}
              onChange={(language) => set({ language })}
              options={[
                { value: "auto", label: t("look.deviceLanguage") },
                ...languages.map((value) => ({
                  value,
                  label: <span lang={value}>{languageNames[value]}</span>,
                })),
              ]}
            />
            <Segmented
              label={t("look.theme")}
              value={settings.theme}
              onChange={(theme) => set({ theme })}
              options={[
                { value: "system", label: t("look.system") },
                { value: "light", label: t("look.light") },
                { value: "dark", label: t("look.dark") },
              ]}
            />
          </div>
          <div className="mt-3 divide-y-2 divide-dashed divide-ink/20">
            <Toggle
              label={t("look.sound")}
              description={t("look.soundDescription")}
              checked={settings.sound}
              onChange={(sound) => set({ sound })}
            />
            <label className="flex items-center gap-4 py-3">
              <span className="font-bold">{t("look.volume")}</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.volume}
                disabled={!settings.sound}
                onChange={(event) => update({ volume: Number(event.target.value) })}
                onPointerUp={() => play("number", 4)}
                className="flex-1 accent-[var(--ink)]"
              />
            </label>
            <Toggle
              label={t("look.animations")}
              description={t("look.animationsDescription")}
              checked={settings.animations}
              onChange={(animations) => set({ animations })}
            />
          </div>
        </Card>
        <Card className="p-5">
          <p className="font-display text-xl font-extrabold">{t("playing.title")}</p>
          <div className="mt-1 divide-y-2 divide-dashed divide-ink/20">
            <Toggle
              label={t("playing.highlight")}
              description={t("playing.highlightDescription")}
              checked={settings.highlightRelated}
              onChange={(highlightRelated) => set({ highlightRelated })}
            />
            <Toggle
              label={t("playing.conflicts")}
              description={t("playing.conflictsDescription")}
              checked={settings.showConflicts}
              onChange={(showConflicts) => set({ showConflicts })}
            />
            <Toggle
              label={t("playing.pairMatrix")}
              description={t("playing.pairMatrixDescription")}
              checked={settings.pairMatrix}
              onChange={(pairMatrix) => set({ pairMatrix })}
            />
            <Toggle
              label={t("playing.shapes")}
              description={t("playing.shapesDescription")}
              checked={settings.colorblindShapes}
              onChange={(colorblindShapes) => set({ colorblindShapes })}
            />
            <Toggle
              label={t("playing.awake")}
              description={t("playing.awakeDescription")}
              checked={settings.keepScreenOn}
              onChange={(keepScreenOn) => set({ keepScreenOn })}
            />
            <div className="py-3">
              <p className="font-bold">{t("playing.keyboard")}</p>
              <p className="mb-2 text-sm text-ink-soft">{t("playing.keyboardDescription")}</p>
              <Segmented
                label={t("playing.keyboard")}
                value={settings.keyboardLayout}
                onChange={(keyboardLayout) => set({ keyboardLayout })}
                options={[
                  { value: "auto", label: t("playing.keyboardAuto") },
                  { value: "qwerty", label: "QWERTY" },
                  { value: "azerty", label: "AZERTY" },
                  { value: "qwertz", label: "QWERTZ" },
                ]}
              />
            </div>
          </div>
        </Card>
        <AccountCard />
        <InstallCard />
        <p className="pb-4 text-center text-sm text-ink-soft">{t("dedication")}</p>
      </div>
    </div>
  );
};

const syncLabel = (
  t: TFunction<"settings">,
  sync: { readonly state: SyncState; readonly pending: number },
  language: string | undefined,
) => {
  const waiting = sync.pending ? t("sync.pending", { count: sync.pending }) : t("sync.synced");
  switch (sync.state.status) {
    case "syncing":
      return t("sync.syncing");
    case "offline":
      return t("sync.offline", { waiting });
    case "expired":
      return t("sync.expired", { waiting });
    default:
      return sync.state.lastSyncedAt
        ? t("sync.lastSync", {
            waiting,
            time: new Date(sync.state.lastSyncedAt).toLocaleTimeString(language, {
              hour: "numeric",
              minute: "2-digit",
            }),
          })
        : waiting;
  }
};

const AccountCard = () => {
  const { t, i18n } = useTranslation("settings");
  const account = useQuery(accountQuery).data;
  const sync = useQuery(syncQuery).data;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);
  const syncNow = useMutation({ mutationFn: actions.syncNow });
  const signOut = useMutation({
    mutationFn: actions.signOut,
    onSuccess: async () => {
      queryClient.clear();
      await navigate({ to: "/" });
    },
  });
  if (!account)
    return (
      <Card className="p-5">
        <p className="font-display text-xl font-extrabold">{t("account.title")}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <p className="mr-auto text-sm text-ink-soft">{t("account.guest")}</p>
          <Button
            size="sm"
            tone="marker"
            icon="user"
            onClick={() => void navigate({ to: "/login" })}
          >
            {t("account.signIn")}
          </Button>
        </div>
      </Card>
    );
  const leaving = () => {
    if (sync?.pending) setConfirming(true);
    else signOut.mutate();
  };
  return (
    <Card className="p-5">
      <p className="font-display text-xl font-extrabold">{t("account.title")}</p>
      <p className="mt-1 text-sm text-ink-soft">
        <Trans
          t={t}
          i18nKey="account.signedInAs"
          values={{ name: account.name, email: account.email }}
          components={{ b: <span className="font-bold text-ink" /> }}
        />
      </p>
      <RenameAccount current={account.name} />
      <AddPasskey />
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink/20 pt-4">
        <p className="mr-auto text-sm font-bold">
          {sync ? syncLabel(t, sync, i18n.resolvedLanguage) : "…"}
        </p>
        {sync?.state.status === "expired" ? (
          <Button
            size="sm"
            tone="marker"
            icon="key"
            onClick={() => void navigate({ to: "/login" })}
          >
            {t("account.signInAgain")}
          </Button>
        ) : (
          <Button
            size="sm"
            icon="refresh"
            disabled={syncNow.isPending || sync?.state.status === "syncing"}
            onClick={() => syncNow.mutate()}
          >
            {t("account.syncNow")}
          </Button>
        )}
        <Button size="sm" icon="logout" disabled={signOut.isPending} onClick={leaving}>
          {t("account.signOut")}
        </Button>
      </div>
      <Modal open={confirming} onClose={() => setConfirming(false)} label={t("account.signOut")}>
        <Card className="p-5">
          <p className="font-display text-2xl font-extrabold">{t("account.confirmTitle")}</p>
          <p className="mt-2">{t("account.confirmBody", { count: sync?.pending ?? 0 })}</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button onClick={() => setConfirming(false)}>{t("account.stay")}</Button>
            <Button
              tone="danger"
              icon="logout"
              disabled={signOut.isPending}
              onClick={() => signOut.mutate()}
            >
              {t("account.signOut")}
            </Button>
          </div>
        </Card>
      </Modal>
    </Card>
  );
};

const passkeyFailure = (t: TFunction<"settings">, error: unknown) =>
  Predicate.hasProperty(error, "code") && error.code === "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED"
    ? t("passkey.exists")
    : t("passkey.failed");

const AddPasskey = () => {
  const { t } = useTranslation("settings");
  const add = useMutation({ mutationFn: actions.addPasskey });
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink/20 pt-4">
      <p className="mr-auto text-sm">
        {add.isSuccess
          ? t("passkey.saved")
          : add.error
            ? passkeyFailure(t, add.error)
            : t("passkey.pitch")}
      </p>
      <Button size="sm" icon="key" disabled={add.isPending} onClick={() => add.mutate()}>
        {add.isPending ? t("passkey.waiting") : t("passkey.add")}
      </Button>
    </div>
  );
};

const RenameAccount = ({ current }: { current: string }) => {
  const { t } = useTranslation("settings");
  const rename = useMutation({ mutationFn: actions.rename });
  const form = useForm({
    defaultValues: { name: "" },
    validators: { onChange: Schema.toStandardSchemaV1(Schema.Struct({ name: DisplayName })) },
    onSubmit: async ({ value, formApi }) => {
      await rename.mutateAsync(value.name.trim());
      formApi.reset();
    },
  });
  return (
    <form
      className="mt-4 flex flex-wrap items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field name="name">
        {(field) => (
          <input
            value={field.state.value}
            maxLength={24}
            onBlur={field.handleBlur}
            onChange={(event) => field.handleChange(event.target.value)}
            placeholder={t("rename.placeholder", { name: current })}
            aria-label={t("rename.label")}
            className="h-11 min-w-0 flex-1 rounded-xl border-[2.5px] border-ink bg-card px-3 font-bold shadow-hard-sm outline-none"
          />
        )}
      </form.Field>
      <form.Subscribe
        selector={(state) =>
          state.canSubmit && !state.isSubmitting && state.values.name.trim() !== ""
        }
      >
        {(canSubmit) => (
          <Button type="submit" disabled={!canSubmit}>
            {t("rename.submit")}
          </Button>
        )}
      </form.Subscribe>
      {rename.isSuccess && <p className="w-full text-sm font-bold">{t("rename.done")}</p>}
      {rename.isError && (
        <p className="w-full text-sm font-bold text-danger">{t("rename.offline")}</p>
      )}
    </form>
  );
};

const isAppleMobile = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

const InstallCard = () => {
  const { t } = useTranslation("settings");
  const pwa = usePwa();
  return (
    <Card tone="sky" className="p-5">
      <p className="font-display text-xl font-extrabold">{t("install.title")}</p>
      <p className="mt-1 text-sm">{pwa.offlineReady ? t("install.ready") : t("install.pending")}</p>
      {pwa.installed ? (
        <p className="mt-3 font-bold">{t("install.installed")}</p>
      ) : pwa.canInstall ? (
        <Button className="mt-4" tone="ink" icon="download" onClick={detach(promptInstall)}>
          {t("install.install")}
        </Button>
      ) : (
        <p className="mt-3 text-sm font-bold">
          {isAppleMobile() ? t("install.apple") : t("install.browser")}
        </p>
      )}
    </Card>
  );
};
