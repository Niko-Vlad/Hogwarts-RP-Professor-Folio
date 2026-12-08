import type { FolioBackupPayload } from '../types/curriculum';

export async function loadFolioDataFromDisk(): Promise<{
  available: boolean;
  exists: boolean;
  recoveredFromBackup?: boolean;
  dataPath?: string;
  data: Partial<FolioBackupPayload> | null;
}> {
  try {
    const res = await fetch('/api/folio-data');
    if (!res.ok) return { available: false, exists: false, data: null };
    const json = (await res.json()) as {
      exists?: boolean;
      recoveredFromBackup?: boolean;
      dataPath?: string;
      data?: Partial<FolioBackupPayload> | null;
    };
    return {
      available: true,
      exists: Boolean(json.exists && json.data),
      recoveredFromBackup: Boolean(json.recoveredFromBackup),
      dataPath: typeof json.dataPath === 'string' ? json.dataPath : undefined,
      data: json.data ?? null,
    };
  } catch {
    return { available: false, exists: false, data: null };
  }
}

export async function saveFolioDataToDisk(payload: FolioBackupPayload): Promise<boolean> {
  try {
    const res = await fetch('/api/folio-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function flushFolioDataBeacon(payload: FolioBackupPayload): boolean {
  try {
    const serialized = JSON.stringify(payload);
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([serialized], { type: 'application/json' });
      if (navigator.sendBeacon('/api/folio-data', blob)) {
        return true;
      }
    }
    void fetch('/api/folio-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: serialized,
      keepalive: true,
    });
    return true;
  } catch {
    return false;
  }
}
