"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { deleteAccount, signOut } from "@/lib/auth";
import { SIGN_IN } from "@/lib/auth-pages";
import { useI18n } from "@/lib/i18n";
import { useAccounts, useIsHead } from "@/lib/store";

/** Log out, and delete the account for good. */
export function AccountActions() {
  const { t } = useI18n();
  const isHead = useIsHead();
  const heads = useAccounts()?.filter((a) => a.role === "head").length ?? 0;
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function leave(action: () => Promise<void>) {
    setBusy(true);
    setFailed(false);
    try {
      await action();
      // A full page load also clears the data this tab was holding.
      window.location.replace(SIGN_IN);
    } catch {
      setBusy(false);
      setFailed(true);
    }
  }

  if (busy) return <p role="status">{t.auth.busy}</p>;
  return (
    <div className="actions">
      <Button onClick={() => leave(signOut)}>{t.auth.signOut}</Button>
      {isHead && heads < 2
        ? <span className="sub">{t.accounts.lastHead}</span>
        : <ConfirmButton label={t.profile.remove} question={t.profile.removeAsk} onConfirm={() => leave(deleteAccount)} />}
      {failed && <p className="field-error" role="alert">{t.auth.answer.down}</p>}
    </div>
  );
}
