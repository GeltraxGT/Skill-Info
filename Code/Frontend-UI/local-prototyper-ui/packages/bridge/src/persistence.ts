// =============================================================================
// File-based Y.Doc Persistence
// =============================================================================
// Stores Y.Doc state as binary updates in ~/.prototyper-sessions/{id}.ydoc

import * as fs from "node:fs";
import * as path from "node:path";
import * as Y from "yjs";

/**
 * Save a Y.Doc to disk as a binary update.
 */
export function saveYDoc(dir: string, id: string, doc: Y.Doc): void {
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, `${id}.ydoc`);
  const update = Y.encodeStateAsUpdate(doc);
  fs.writeFileSync(filePath, update);
}

/**
 * Load a Y.Doc from disk. Returns true if the file existed and was loaded.
 */
export function loadYDoc(dir: string, id: string, doc: Y.Doc): boolean {
  const filePath = path.join(dir, `${id}.ydoc`);
  if (!fs.existsSync(filePath)) {
    return false;
  }
  const data = fs.readFileSync(filePath);
  Y.applyUpdate(doc, new Uint8Array(data));
  return true;
}

/**
 * Delete a persisted Y.Doc file.
 */
export function deleteYDoc(dir: string, id: string): void {
  const filePath = path.join(dir, `${id}.ydoc`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}
