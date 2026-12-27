"use client";

import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n";
import { FLOW, type Status } from "@/lib/types";

/** The five stages in order. A transaction on hold is paused at review. */
export function StageTrack({ status }: { status: Status }) {
  const { t } = useI18n();
  const current = FLOW.indexOf(status === "hold" ? "review" : status);
  const finished = status === "completed";
  return (
    <ol className="stages">
      {FLOW.map((stage, i) => {
        const done = i < current || finished;
        const active = i === current && !finished;
        const state = done ? "done" : active ? (status === "hold" ? "held" : "active") : "todo";
        return (
          <li key={stage} className={`stage stage-${state}`} aria-current={active ? "step" : undefined}>
            <span className="stage-dot">{done ? <Icon name="check" /> : i + 1}</span>
            <span>{t.status[stage]}</span>
          </li>
        );
      })}
    </ol>
  );
}
