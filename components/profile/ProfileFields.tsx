"use client";

import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { useI18n } from "@/lib/i18n";
import { checkProfile, type ProfileValues } from "@/lib/profile";
import { STAFF_DEPARTMENTS } from "@/lib/types";

/** The problems with a person's details, in the language on screen. */
export function useProfileErrors() {
  const { t } = useI18n();
  const words = { required: t.form.required, civilId: t.form.civilId, badBirth: t.profile.badBirth, badPhone: t.profile.badPhone };
  return (values: ProfileValues) =>
    Object.fromEntries(Object.entries(checkProfile(values)).map(([key, problem]) => [key, words[problem]])) as Partial<ProfileValues>;
}

interface Props {
  values: ProfileValues;
  errors: Partial<ProfileValues>;
  set: (key: keyof ProfileValues) => (value: string) => void;
}

/** The details every account has, besides its email and password. */
export function ProfileFields({ values, errors, set }: Props) {
  const { t } = useI18n();
  return (
    <>
      <Field label={t.profile.name} error={errors.name}>
        {(c) => <input {...c} dir="auto" autoComplete="name" maxLength={80} value={values.name} onChange={(e) => set("name")(e.target.value)} />}
      </Field>
      <Field label={t.profile.department} error={errors.department}>
        {(c) => (
          <Select {...c} value={values.department} onChange={set("department")}
            options={[["", t.form.choose], ...STAFF_DEPARTMENTS.map((d): [string, string] => [d, t.staffDept[d]])]} />
        )}
      </Field>
      <Field label={t.profile.birthDate} error={errors.birthDate}>
        {(c) => <input {...c} type="date" autoComplete="bday" min="1900-01-01" value={values.birthDate} onChange={(e) => set("birthDate")(e.target.value)} />}
      </Field>
      <Field label={t.profile.phone} error={errors.phone}>
        {(c) => <input {...c} type="tel" dir="ltr" autoComplete="tel" maxLength={24} value={values.phone} onChange={(e) => set("phone")(e.target.value)} />}
      </Field>
    </>
  );
}
