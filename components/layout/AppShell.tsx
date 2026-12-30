"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProfileGate } from "@/components/profile/ProfileGate";
import { isAuthPage } from "@/lib/auth-pages";
import { useI18n } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { SyncNotice } from "./SyncNotice";
import { NavLinks } from "./NavLinks";
import { ProfileLink } from "./ProfileLink";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  if (isAuthPage(usePathname())) return children;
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
          <div className="brand-actions"><LanguageToggle /><ProfileLink /></div>
        </div>
        <NavLinks />
        <p className="demo-note">{t.demoNote}</p>
      </div>
      <main id="main"><SyncNotice /><ProfileGate>{children}</ProfileGate></main>
    </div>
  );
}
