"use client";

import { AccountActions } from "@/components/profile/AccountActions";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DateText } from "@/components/ui/DateText";
import { Facts } from "@/components/ui/Facts";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { useProfile } from "@/lib/store";

export function ProfileScreen() {
  const { t } = useI18n();
  const profile = useProfile();
  if (!profile) return <Loading />;
  return (
    <>
      <PageHeader title={t.profile.title}>
        {profile.role === "head" && <ButtonLink href="/accounts">{t.accounts.title}</ButtonLink>}
      </PageHeader>
      <Card title={t.profile.info} className="profile-card">
        <Facts items={[
          [t.profile.name, <bdi key="name">{profile.name}</bdi>],
          [t.auth.email, <bdi key="email">{profile.email}</bdi>],
          [t.profile.department, t.staffDept[profile.department]],
          [t.accounts.role, t.role[profile.role]],
          [t.profile.birthDate, <DateText key="birth" iso={profile.birthDate} />],
          [t.profile.phone, <bdi key="phone" dir="ltr">{profile.phone}</bdi>],
        ]} />
      </Card>
      <AccountActions />
    </>
  );
}
