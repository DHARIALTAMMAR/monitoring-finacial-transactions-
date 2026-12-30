"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";
import { useAccounts, useIsHead, useTransactions } from "@/lib/store";
import { needsAttention } from "@/lib/transactions";

const LINKS = [
  ["/", "home", "home"],
  ["/courses", "courses", "book"],
  ["/transactions", "transactions", "list"],
  ["/workflow", "workflow", "flow"],
  ["/alerts", "alerts", "bell"],
  ["/reports", "reports", "chart"],
  ["/team", "team", "team"],
  ["/accounts", "accounts", "person"],
] as const satisfies readonly (readonly [string, string, IconName])[];

// Phones have room for five; other screens link to these.
const WIDE_ONLY = ["/workflow", "/team", "/accounts"];

export function NavLinks() {
  const { t } = useI18n();
  const path = usePathname();
  const waiting = useTransactions()?.filter(needsAttention).length ?? 0;
  const isHead = useIsHead();
  const newAccounts = useAccounts()?.filter((a) => a.role === "pending").length ?? 0;
  return (
    <nav className="nav" aria-label={t.mainNav}>
      {LINKS.filter(([href]) => href !== "/accounts" || isHead).map(([href, key, icon]) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} className={WIDE_ONLY.includes(href) ? "nav-wide" : undefined} aria-current={active ? "page" : undefined}>
            <Icon name={icon} />
            <span>{t.nav[key]}</span>
            {key === "accounts" && newAccounts > 0 && (
              <b className="nav-count">{newAccounts}<span className="sr-only"> {t.accounts.waitingList}</span></b>
            )}
            {key === "alerts" && waiting > 0 && (
              <b className="nav-count">{waiting}<span className="sr-only"> {t.alerts.attention}</span></b>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
