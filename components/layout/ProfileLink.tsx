"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";

export function ProfileLink() {
  const { t } = useI18n();
  return (
    <Link href="/profile" className="lang-toggle profile-link" aria-current={usePathname() === "/profile" ? "page" : undefined}>
      <Icon name="person" />{t.profile.title}
    </Link>
  );
}
