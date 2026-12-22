// Keeps the PDF a signed-out visitor picked across the Google sign-in
// redirect, so they don't have to choose it again. Stored in IndexedDB in
// this browser only, never uploaded, and dropped after 30 minutes or as soon
// as it's restored.

const DB = "kup";
const STORE = "pending";
const KEY = "file";
const MAX_AGE_MS = 30 * 60 * 1000;

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(
  mode: IDBTransactionMode,
  fn: (s: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function stashPendingFile(file: File): Promise<void> {
  try {
    await run("readwrite", (s) =>
      s.put(
        { blob: file, name: file.name, type: file.type, at: Date.now() },
        KEY,
      ),
    );
  } catch {
    // Private mode or storage blocked: the visitor just re-picks the file.
  }
}

export async function takePendingFile(): Promise<File | null> {
  try {
    const rec = (await run("readonly", (s) => s.get(KEY))) as
      { blob: Blob; name: string; type: string; at: number } | undefined;
    if (!rec) return null;
    await run("readwrite", (s) => s.delete(KEY));
    if (Date.now() - rec.at > MAX_AGE_MS) return null;
    return new File([rec.blob], rec.name, {
      type: rec.type || "application/pdf",
    });
  } catch {
    return null;
  }
}
