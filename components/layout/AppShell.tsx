"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { isAuthPage } from "@/lib/auth-pages";
import { useI18n } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { SyncNotice } from "./SyncNotice";
import { NavLinks } from "./NavLinks";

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
          <div className="brand-actions"><LanguageToggle /><SignOutButton /></div>
        </div>
        <NavLinks />
        <p className="demo-note">{t.demoNote}</p>
      </div>
      <main id="main"><SyncNotice />{children}</main>
    </div>
  );
}
