const MAX_BYTES = 10 * 1024 * 1024;
export const ACCEPTED_FILES = ["application/pdf", "image/jpeg", "image/png"];

export const fileProblem = (file: Pick<File, "type" | "size">): "badType" | "tooBig" | null =>
  !ACCEPTED_FILES.includes(file.type) ? "badType" : file.size > MAX_BYTES ? "tooBig" : null;

/** Downloads a file made in the browser. */
export function saveBlob(blob: Blob, name: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}
