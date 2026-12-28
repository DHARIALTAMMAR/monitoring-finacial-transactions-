// Attached files are too big for localStorage, so they live in this browser's IndexedDB.
const STORE = "files";
const MAX_BYTES = 10 * 1024 * 1024;
export const ACCEPTED_FILES = ["application/pdf", "image/jpeg", "image/png"];

export const fileProblem = (file: File): "badType" | "tooBig" | null =>
  !ACCEPTED_FILES.includes(file.type) ? "badType" : file.size > MAX_BYTES ? "tooBig" : null;

function open() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("financial-coordination", 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction(STORE, mode);
      const request = action(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

export const saveFile = (id: string, file: Blob) => run("readwrite", (store) => store.put(file, id));
export const loadFile = (id: string) => run<Blob | undefined>("readonly", (store) => store.get(id));
export const removeFile = (id: string) => run("readwrite", (store) => store.delete(id));
export const removeAllFiles = () => run("readwrite", (store) => store.clear());

/** Opens a blob in a new tab, or saves it when given a file name. */
export function showBlob(blob: Blob, saveAs?: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  if (saveAs) link.download = saveAs;
  else {
    link.target = "_blank";
    link.rel = "noopener";
  }
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}
