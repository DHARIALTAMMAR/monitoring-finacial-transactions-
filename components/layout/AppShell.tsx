"use client";

import { usePathname } from "next/navigation";
import { ProfileGate } from "@/components/profile/ProfileGate";
import { isAuthPage } from "@/lib/auth-pages";
import { useI18n } from "@/lib/i18n";
import { Sidebar } from "./Sidebar";
import { SyncNotice } from "./SyncNotice";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  if (isAuthPage(usePathname())) return children;
  return (
    <div className="shell">
      <a className="skip" href="#main">{t.skip}</a>
      <Sidebar />
      <main id="main"><SyncNotice /><ProfileGate>{children}</ProfileGate></main>
    </div>
  );
}
