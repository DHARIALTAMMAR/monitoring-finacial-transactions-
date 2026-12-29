"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { SyncNotice } from "./SyncNotice";
import { NavLinks } from "./NavLinks";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="shell">
      <a className="skip" href="#main">{t.skip}</a>
      <div className="sidebar">
        <div className="brand-row">
          <Link href="/" className="brand">
            <strong>{t.appName}</strong>
            <span>{t.administration}</span>
            <span>{t.department}</span>
          </Link>
          <LanguageToggle />
        </div>
        <NavLinks />
        <p className="demo-note">{t.demoNote}</p>
      </div>
      <main id="main"><SyncNotice />{children}</main>
    </div>
  );
}
