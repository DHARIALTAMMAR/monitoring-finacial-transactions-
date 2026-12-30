"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ACCEPTED_FILES, fileProblem } from "@/lib/files";
import { hasCivilId } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { addAttachment, deleteAttachment, useIsHead } from "@/lib/store";
import { isApproved } from "@/lib/transactions";
import type { DocumentKind, Transaction } from "@/lib/types";

/** One kind of document: the files attached for it and a button to add another. */
export function DocumentRow({ transaction, kind }: { transaction: Transaction; kind: DocumentKind }) {
  const { t } = useI18n();
  const canRemove = useIsHead() || !isApproved(transaction);
  const id = useId();
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const files = transaction.attachments.filter((a) => a.kind === kind);

  async function attach(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    const refused = fileProblem(file);
    if (refused || hasCivilId(file.name)) return setProblem(refused ? t.docs[refused] : t.form.civilId);
    setProblem("");
    setBusy(true);
    const saved = await addAttachment(transaction.id, kind, file);
    setBusy(false);
    if (!saved) setProblem(t.docs.failed);
  }

  async function detach(attachmentId: string) {
    setBusy(true);
    await deleteAttachment(attachmentId);
    setBusy(false);
  }

  return (
    <li>
      <div className="doc-files">
        <strong>{t.docs.kind[kind]}</strong>
        {files.length === 0 && <span className="missing-docs">{t.docs.none}</span>}
        {files.map((file) => (
          <span key={file.id} className="doc-file">
            {file.demo
              ? <span><bdi>{file.name}</bdi> <small>({t.docs.demo})</small></span>
              : <a href={`/api/documents/${file.id}`} target="_blank" rel="noopener"><bdi>{file.name}</bdi></a>}
            {canRemove && (
              <Button variant="quiet" aria-label={`${t.docs.remove} ${file.name}`} disabled={busy} onClick={() => detach(file.id)}>
                {t.docs.remove}
              </Button>
            )}
          </span>
        ))}
        {problem && <p className="field-error" role="alert">{problem}</p>}
      </div>
      <div className="file-picker">
        <input id={id} type="file" disabled={busy} className="sr-only" accept={ACCEPTED_FILES.join(",")}
          aria-label={`${t.docs.attach}: ${t.docs.kind[kind]}`}
          onChange={async (e) => { const input = e.currentTarget; await attach(input); input.value = ""; }} />
        <label htmlFor={id} className="button">{busy ? t.docs.saving : t.docs.attach}</label>
      </div>
    </li>
  );
}
