"use client";

import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { useForm } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { EMPTY_PROFILE } from "@/lib/profile";
import { addProfile } from "@/lib/store";
import { AccountActions } from "./AccountActions";
import { ProfileFields, useProfileErrors } from "./ProfileFields";

export function CompleteProfile() {
  const { t } = useI18n();
  const { values, errors, busy, set, onSubmit } = useForm(() => EMPTY_PROFILE, useProfileErrors());
  return (
    <>
      <PageHeader title={t.profile.completeTitle} intro={t.profile.madeUp} />
      <form className="card form" onSubmit={onSubmit(async () => { await addProfile(values); })} noValidate>
        <ProfileFields values={values} errors={errors} set={set} />
        <div className="actions field-wide">
          <Button type="submit" variant="primary" disabled={busy}>{busy ? t.auth.busy : t.profile.save}</Button>
        </div>
      </form>
      <AccountActions />
    </>
  );
}
