"use client";

import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { hasCivilId, useForm } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { saveProvider } from "@/lib/store";
import type { Provider } from "@/lib/types";

interface Props {
  provider?: Provider;
  others: Provider[];
  onDone: () => void;
}

/** Adds a provider, or renames the one it is given. */
export function ProviderForm({ provider, others, onDone }: Props) {
  const { t } = useI18n();
  const taken = (name: string) => others.some((p) => p.id !== provider?.id && p.name === name);
  const { values, errors, busy, set, onSubmit } = useForm(() => ({ name: provider?.name ?? "" }), ({ name }) => {
    const text = name.trim();
    if (!text) return { name: t.form.required };
    if (hasCivilId(text)) return { name: t.form.civilId };
    return taken(text) ? { name: t.provider.duplicate } : {};
  });
  return (
    <form className="inline-form" noValidate onSubmit={onSubmit(async () => { if (await saveProvider(values.name.trim(), provider?.id)) onDone(); })}>
      <Field label={t.provider.name} error={errors.name}>
        {(c) => <input {...c} dir="auto" maxLength={120} value={values.name} onChange={(e) => set("name")(e.target.value)} />}
      </Field>
      <Button type="submit" variant="primary" disabled={busy}>{provider ? t.provider.save : t.provider.add}</Button>
      {provider && <Button onClick={onDone}>{t.form.cancel}</Button>}
    </form>
  );
}
