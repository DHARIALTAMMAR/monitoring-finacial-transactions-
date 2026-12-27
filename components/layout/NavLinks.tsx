"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";
import { useTransactions } from "@/lib/store";
import { isOverdue } from "@/lib/transactions";

const LINKS = [
  ["/", "home", "home"],
  ["/transactions", "transactions", "list"],
  ["/workflow", "workflow", "flow"],
  ["/alerts", "alerts", "bell"],
  ["/team", "team", "team"],
] as const satisfies readonly (readonly [string, string, IconName])[];

export function NavLinks() {
  const { t } = useI18n();
  const path = usePathname();
  const late = useTransactions()?.filter(isOverdue).length ?? 0;
  return (
    <nav className="nav" aria-label={t.mainNav}>
      {LINKS.map(([href, key, icon]) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined}>
            <Icon name={icon} />
            <span>{t.nav[key]}</span>
            {key === "alerts" && late > 0 && (
              <b className="nav-count">{late}<span className="sr-only"> {t.alerts.overdue}</span></b>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
