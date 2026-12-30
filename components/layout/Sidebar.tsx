"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { useIsHead } from "@/lib/store";
import { LanguageToggle } from "./LanguageToggle";
import { NavLinks } from "./NavLinks";
import { ProfileLink } from "./ProfileLink";

/** The menu, in its own colours for the head of department. */
export function Sidebar() {
  const { t } = useI18n();
  return (
    <div className={useIsHead() ? "sidebar sidebar-head" : "sidebar"}>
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
  );
}
