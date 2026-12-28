"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ACCEPTED_FILES, fileProblem, loadFile, saveFile, showBlob } from "@/lib/files";
import { hasCivilId } from "@/lib/form";
import { useI18n } from "@/lib/i18n";
import { addAttachment, deleteAttachment } from "@/lib/store";
import type { Attachment, DocumentKind, Transaction } from "@/lib/types";

/** One kind of document: the files attached for it and a button to add another. */
export function DocumentRow({ transaction, kind }: { transaction: Transaction; kind: DocumentKind }) {
  const { t } = useI18n();
  const id = useId();
  const [problem, setProblem] = useState("");
  const files = transaction.attachments.filter((a) => a.kind === kind);

  async function attach(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    const refused = fileProblem(file);
    if (refused || hasCivilId(file.name)) return setProblem(refused ? t.docs[refused] : t.form.civilId);
    const attachment: Attachment = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, kind, name: file.name };
    try {
      await saveFile(attachment.id, file);
      addAttachment(transaction.id, attachment);
      setProblem("");
    } catch {
      setProblem(t.docs.failed);
    }
  }

  async function show(attachment: Attachment) {
    const file = await loadFile(attachment.id).catch(() => undefined);
    setProblem(file ? "" : t.docs.lost);
    if (file) showBlob(file);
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
              : <button type="button" className="link-button" onClick={() => show(file)}><bdi>{file.name}</bdi></button>}
            <Button variant="quiet" aria-label={`${t.docs.remove} ${file.name}`} onClick={() => deleteAttachment(transaction.id, file)}>
              {t.docs.remove}
            </Button>
          </span>
        ))}
        {problem && <p className="field-error" role="alert">{problem}</p>}
      </div>
      <div className="file-picker">
        <input id={id} type="file" className="sr-only" accept={ACCEPTED_FILES.join(",")}
          aria-label={`${t.docs.attach}: ${t.docs.kind[kind]}`}
          onChange={async (e) => { const input = e.currentTarget; await attach(input); input.value = ""; }} />
        <label htmlFor={id} className="button">{t.docs.attach}</label>
      </div>
    </li>
  );
}
