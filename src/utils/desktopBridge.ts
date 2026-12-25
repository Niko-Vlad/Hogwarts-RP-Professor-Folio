import type { FolioBackupPayload, SurfaceMode } from '../types/curriculum';

export type DesktopHotkeyAction = 'copy-next-me' | 'copy-top-macro';

export interface HogwartsDesktopAPI {
  isElectron: boolean;
  platform: string;
  setTitleBarSurface: (mode: SurfaceMode) => void;
  setMiniMode: (enabled: boolean) => Promise<boolean>;
  setGlobalHotkeys: (enabled: boolean) => Promise<{ ok: boolean; registered: string[] }>;
  writeClipboard: (text: string) => Promise<boolean>;
  getDataPath: () => Promise<string>;
  openDataFolder: () => Promise<boolean>;
  flushBeforeClose: (payload: FolioBackupPayload) => boolean;
  onHotkey: (handler: (action: DesktopHotkeyAction) => void) => () => void;
}

declare global {
  interface Window {
    hogwartsDesktop?: HogwartsDesktopAPI;
  }
}

export function getDesktopBridge(): HogwartsDesktopAPI | null {
  if (typeof window === 'undefined') return null;
  const api = window.hogwartsDesktop;
  return api && api.isElectron ? api : null;
}

export function isElectronDesktop(): boolean {
  return getDesktopBridge() !== null;
}
