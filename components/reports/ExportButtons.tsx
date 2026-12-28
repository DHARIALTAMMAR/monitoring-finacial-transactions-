"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { today } from "@/lib/dates";
import { useI18n } from "@/lib/i18n";

/** PDF goes through the browser's print window, which shapes Arabic text correctly. */
export function ExportButtons({ onExcel }: { onExcel: () => Promise<void> }) {
  const { t } = useI18n();
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");

  async function excel() {
    setState("busy");
    try {
      await onExcel();
      setState("idle");
    } catch (error) {
      console.error("Excel export:", error);
      setState("failed");
    }
  }

  function pdf() {
    // The page title becomes the suggested file name.
    const title = document.title;
    document.title = `${t.report.fileName}-${today()}`;
    window.addEventListener("afterprint", () => { document.title = title; }, { once: true });
    window.print();
  }

  return (
    <>
      <Button variant="primary" onClick={pdf}>{t.report.pdf}</Button>
      <Button onClick={excel} disabled={state === "busy"}>{state === "busy" ? t.report.preparing : t.report.excel}</Button>
      {state === "failed" && <p className="field-error" role="alert">{t.report.failed}</p>}
    </>
  );
}
