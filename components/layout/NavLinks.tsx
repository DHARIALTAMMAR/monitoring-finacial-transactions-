"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";
import { useTransactions } from "@/lib/store";
import { needsAttention } from "@/lib/transactions";

const LINKS = [
  ["/", "home", "home"],
  ["/courses", "courses", "book"],
  ["/transactions", "transactions", "list"],
  ["/workflow", "workflow", "flow"],
  ["/alerts", "alerts", "bell"],
  ["/reports", "reports", "chart"],
  ["/team", "team", "team"],
] as const satisfies readonly (readonly [string, string, IconName])[];

// Phones have room for five; other screens link to these two.
const WIDE_ONLY = ["/workflow", "/team"];

export function NavLinks() {
  const { t } = useI18n();
  const path = usePathname();
  const waiting = useTransactions()?.filter(needsAttention).length ?? 0;
  return (
    <nav className="nav" aria-label={t.mainNav}>
      {LINKS.map(([href, key, icon]) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} className={WIDE_ONLY.includes(href) ? "nav-wide" : undefined} aria-current={active ? "page" : undefined}>
            <Icon name={icon} />
            <span>{t.nav[key]}</span>
            {key === "alerts" && waiting > 0 && (
              <b className="nav-count">{waiting}<span className="sr-only"> {t.alerts.attention}</span></b>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
