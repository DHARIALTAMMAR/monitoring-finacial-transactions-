"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Button } from "./Button";

interface Props {
  label: string;
  question: string;
  onConfirm: () => void;
}

export function ConfirmButton({ label, question, onConfirm }: Props) {
  const { t } = useI18n();
  const [asking, setAsking] = useState(false);
  if (!asking) return <Button variant="quiet" onClick={() => setAsking(true)}>{label}</Button>;
  return (
    <div className="confirm" role="group" aria-label={question}>
      <span>{question}</span>
      <Button variant="danger" onClick={() => { setAsking(false); onConfirm(); }}>{t.detail.yes}</Button>
      <Button autoFocus onClick={() => setAsking(false)}>{t.detail.no}</Button>
    </div>
  );
}
