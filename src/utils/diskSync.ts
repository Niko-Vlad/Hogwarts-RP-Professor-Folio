import type { FolioBackupPayload } from '../types/curriculum';
import { parseBackupJson } from './backup';
import { isElectronDesktop } from './desktopBridge';

export async function loadFolioDataFromDisk(): Promise<{
  available: boolean;
  exists: boolean;
  recoveredFromBackup?: boolean;
  dataPath?: string;
  error?: string;
  data: Partial<FolioBackupPayload> | null;
}> {
  try {
    const res = await fetch('/api/folio-data');
    if (!res.ok) {
      return {
        available: false, exists: false, data: null,
        error: res.status >= 500 || isElectronDesktop()
          ? 'Could not load your Folio. Automatic disk saves are paused to protect existing files.'
          : undefined,
      };
    }
    const json = (await res.json()) as {
      exists?: boolean;
      recoveredFromBackup?: boolean;
      dataPath?: string;
      data?: Partial<FolioBackupPayload> | null;
    };
    let data: Partial<FolioBackupPayload> | null = null;
    if (json.exists) {
      const validated = parseBackupJson(JSON.stringify(json.data));
      if (!validated.ok) {
        return { available: false, exists: true, data: null, error: validated.error };
      }
      data = validated.data;
    } else if (typeof json.exists !== 'boolean') {
      return { available: false, exists: false, data: null };
    }
    return {
      available: true,
      exists: Boolean(json.exists && json.data),
      recoveredFromBackup: Boolean(json.recoveredFromBackup),
      dataPath: typeof json.dataPath === 'string' ? json.dataPath : undefined,
      data,
    };
  } catch {
    return {
      available: false, exists: false, data: null,
      error: isElectronDesktop() ? 'Could not connect to Folio storage. Export a backup before closing.' : undefined,
    };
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
    }).catch(() => {});
    return true;
  } catch {
    return false;
  }
}
