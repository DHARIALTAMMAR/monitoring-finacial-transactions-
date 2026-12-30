"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { useI18n } from "@/lib/i18n";
import { setRole } from "@/lib/store";
import { ROLES, type Account, type Role } from "@/lib/types";

/** One account, with its role to change. The last head of department has to stay one. */
export function AccountRow({ account, locked }: { account: Account; locked: boolean }) {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  async function change(role: Role) {
    setBusy(true);
    await setRole(account.id, role);
    setBusy(false);
  }
  return (
    <li>
      <div className="account-who">
        <strong><bdi>{account.name}</bdi></strong>
        <span className="sub"><bdi>{account.email}</bdi> · {t.staffDept[account.department]}</span>
        {locked && <span className="sub">{t.accounts.lastHead}</span>}
      </div>
      {account.role === "pending" ? (
        <Button variant="primary" disabled={busy} onClick={() => change("employee")}>{t.accounts.approve}</Button>
      ) : (
        <Field label={t.accounts.role}>
          {(c) => (
            <Select {...c} value={account.role} disabled={busy || locked} onChange={(role) => change(role as Role)}
              options={ROLES.map((role) => [role, role === "pending" ? t.accounts.stopped : t.role[role]])} />
          )}
        </Field>
      )}
    </li>
  );
}
