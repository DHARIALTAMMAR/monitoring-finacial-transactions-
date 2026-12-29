"use client";

import { useState } from "react";
import { signOut } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";

export function SignOutButton() {
  const { t } = useI18n();
  const [busy, setBusy] = useState(false);
  async function leave() {
    setBusy(true);
    await signOut().catch(() => {});
    // A full page load also clears the data this tab was holding.
    window.location.replace("/sign-in");
  }
  return <button type="button" className="lang-toggle" disabled={busy} onClick={leave}>{t.auth.signOut}</button>;
}
