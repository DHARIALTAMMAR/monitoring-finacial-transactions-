import Link from "next/link";

interface Props {
  label: string;
  value: number;
  href: string;
  tone?: "late" | "soon";
}

export function StatTile({ label, value, href, tone }: Props) {
  return (
    <Link href={href} className={tone && value > 0 ? `stat stat-${tone}` : "stat"}>
      <span>{label}</span>
      <strong>{value}</strong>
    </Link>
  );
}
