import Link from "next/link";
import { Icon } from "./Icon";

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="back-link"><Icon name="back" />{children}</Link>;
}
