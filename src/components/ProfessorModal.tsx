import { useDialogFocus } from '../hooks/useDialogFocus';
import { useEffect, useRef, useState } from 'react';
import {
  Download,
  FolderOpen,
  HardDrive,
  Keyboard,
  Package,
  RotateCcw,
  ScrollText,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import type { ChatFormatStyle, SubjectCurriculum, SubjectId } from '../types/curriculum';
import { CHAT_FORMAT_PRESETS, formatChatPreview, formatEmoteForChat } from '../utils/chatFormat';
import { getDesktopBridge, isElectronDesktop } from '../utils/desktopBridge';

export type SettingsTab = 'profile' | 'shortcuts' | 'backup';

interface ProfessorModalProps {
  isOpen: boolean;
  initialTab?: SettingsTab;
  curriculum: SubjectCurriculum[];
  professorName: string;
  primarySubjectId: SubjectId;
  showChatPreview: boolean;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  globalHotkeysEnabled: boolean;
  diskSyncStatus: 'synced' | 'syncing' | 'browser-only' | 'error';
  dataPath?: string;
  customCount: number;
  editedCount: number;
  hiddenBuiltinCount: number;
  totalBuiltinCount: number;
  favoriteCount: number;
  taughtCount: number;
  onChangeProfessorName: (name: string) => void;
  onChangePrimarySubject: (subjectId: SubjectId) => void;
  onToggleChatPreview: () => void;
  onChangeChatFormat: (format: ChatFormatStyle) => void;
  onChangeCustomChatPrefix: (prefix: string) => void;
  onToggleGlobalHotkeys: () => void;
  onOpenAppointmentLetter: () => void;
  onOpenLessonExchange: () => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
  onDeleteAllDefaultLessons: () => void;
  onRestoreAllDefaultLessons: () => void;
  onClose: () => void;
}

const NAVIGATION_KEYS = [
  { key: '⌘K / /', desc: 'Spotlight search, spells & commands' },
  { key: 'J / K or [ / ]', desc: 'Next / previous lesson' },
  { key: 'B', desc: 'Toggle curriculum sidebar' },
  { key: 'Esc', desc: 'Close modal, companion panel, or popover' },
];

const TEACHING_KEYS = [
  { key: 'C', desc: 'Copy next unsent emote' },
  { key: 'P', desc: 'Present (Teleprompter view)' },
  { key: 'F', desc: 'Toggle Split Live Launchpad' },
  { key: 'H', desc: 'Toggle Mini Companion HUD' },
  { key: 'R', desc: 'Spell & Outcome Roll (1–100)' },
  { key: '?', desc: 'Open Shortcuts tab' },
];

export function ProfessorModal({
  isOpen,
  initialTab = 'profile',
  curriculum,
  professorName,
  primarySubjectId,
  showChatPreview,
  chatFormat,
  customChatPrefix,
  globalHotkeysEnabled,
  diskSyncStatus,
  dataPath,
  customCount,
  editedCount,
  hiddenBuiltinCount,
  totalBuiltinCount,
  favoriteCount,
  taughtCount,
  onChangeProfessorName,
  onChangePrimarySubject,
  onToggleChatPreview,
  onChangeChatFormat,
  onChangeCustomChatPrefix,
  onToggleGlobalHotkeys,
  onOpenAppointmentLetter,
  onOpenLessonExchange,
  onExportBackup,
  onImportBackupFile,
  onDeleteAllDefaultLessons,
  onRestoreAllDefaultLessons,
  onClose,
}: ProfessorModalProps) {
  const dialogRef = useDialogFocus(isOpen);
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isElectron = isElectronDesktop();

  useEffect(() => {
    if (isOpen) setTab(initialTab);
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const formattedSample = formatEmoteForChat(
    '/me taps the oak lectern twice to quiet the room',
    chatFormat,
    customChatPrefix
  );
  const previewSample = formatChatPreview(
    '/me taps the oak lectern twice to quiet the room',
    professorName,
    chatFormat,
    customChatPrefix
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Settings, Shortcuts and Backups"
    >
      <div
        className="apple-popover w-full max-w-2xl max-h-[88vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header + 3 Clean Tabs */}
        <div
          className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline-strong)' }}
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              Settings &amp; Shortcuts
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="apple-segmented">
              <button
                type="button"
                data-active={tab === 'profile'}
                onClick={() => setTab('profile')}
                className="apple-segmented-item px-2.5 py-1 text-xs"
              >
                Profile &amp; Chat
              </button>
              <button
                type="button"
                data-active={tab === 'shortcuts'}
                onClick={() => setTab('shortcuts')}
                className="apple-segmented-item px-2.5 py-1 text-xs"
              >
                Shortcuts
              </button>
              <button
                type="button"
                data-active={tab === 'backup'}
                onClick={() => setTab('backup')}
                className="apple-segmented-item px-2.5 py-1 text-xs"
              >
                Save &amp; Packs
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="apple-icon-btn w-8 h-8"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          {/* TAB 1: PROFILE & CHAT */}
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                    <UserCheck className="w-3.5 h-3.5" style={{ color: 'var(--accent-ink)' }} />
                    <span>Professor RP Name</span>
                  </span>
                  <input
                    type="text"
                    value={professorName}
                    onChange={(e) => onChangeProfessorName(e.target.value)}
                    placeholder="e.g. Prof. Vance"
                    className="w-full rounded-xl px-3 py-2 text-sm border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Primary Department
                  </span>
                  <select
                    value={primarySubjectId}
                    onChange={(e) => onChangePrimarySubject(e.target.value as SubjectId)}
                    className="w-full rounded-xl px-3 py-2 text-sm border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    {curriculum.map((subj) => (
                      <option key={subj.id} value={subj.id}>
                        {subj.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <section
                className="space-y-3 rounded-2xl p-4 border"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold block" style={{ color: 'var(--ink)' }}>
                      RP Server Emote Format
                    </span>
                    <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      Applies automatically across all lessons, macros, and rolls
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAppointmentLetter();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium folio-hover shrink-0"
                    style={{
                      background: 'var(--surface-elevated)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <ScrollText className="w-3.5 h-3.5" />
                    <span>Appointment Letter</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {CHAT_FORMAT_PRESETS.map((preset) => {
                    const active = chatFormat === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onChangeChatFormat(preset.id)}
                        title={preset.description}
                        className="px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors folio-hover"
                        style={{
                          background: active ? 'var(--accent-soft)' : 'var(--me-bg)',
                          borderColor: active ? 'var(--accent-border)' : 'var(--hairline-strong)',
                          color: active ? 'var(--accent-ink)' : 'var(--ink)',
                        }}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {chatFormat === 'custom' && (
                  <input
                    type="text"
                    value={customChatPrefix}
                    onChange={(e) => onChangeCustomChatPrefix(e.target.value)}
                    placeholder="Custom prefix (e.g. /act)"
                    className="w-full font-mono-cmd rounded-lg px-3 py-1.5 text-xs border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  />
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Show live RP chat preview beneath each emote card
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showChatPreview}
                    data-checked={showChatPreview}
                    onClick={onToggleChatPreview}
                    className="apple-switch"
                  >
                    <span className="apple-switch-thumb" />
                  </button>
                </div>

                <div
                  className="rounded-xl px-3 py-2 border text-xs space-y-1"
                  style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)' }}
                >
                  <div className="font-mono-cmd" style={{ color: 'var(--me-ink)' }}>
                    {formattedSample}
                  </div>
                  {showChatPreview && (
                    <div className="italic" style={{ color: 'var(--ink-muted)' }}>
                      {previewSample}
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: SHORTCUTS & GLOBAL HOTKEYS */}
          {tab === 'shortcuts' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <section className="space-y-1.5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                    Navigation
                  </h3>
                  {NAVIGATION_KEYS.map((s) => (
                    <div
                      key={s.key}
                      className="flex items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl border"
                      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                    >
                      <span style={{ color: 'var(--ink-muted)' }}>{s.desc}</span>
                      <kbd
                        className="font-mono-cmd text-[10.5px] px-1.5 py-0.5 rounded border shrink-0 font-semibold"
                        style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--accent-ink)' }}
                      >
                        {s.key}
                      </kbd>
                    </div>
                  ))}
                </section>

                <section className="space-y-1.5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                    Live Classroom
                  </h3>
                  {TEACHING_KEYS.map((s) => (
                    <div
                      key={s.key}
                      className="flex items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl border"
                      style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                    >
                      <span style={{ color: 'var(--ink-muted)' }}>{s.desc}</span>
                      <kbd
                        className="font-mono-cmd text-[10.5px] px-1.5 py-0.5 rounded border shrink-0 font-semibold"
                        style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline-strong)', color: 'var(--accent-ink)' }}
                      >
                        {s.key}
                      </kbd>
                    </div>
                  ))}
                </section>
              </div>

              {/* Desktop Global Hotkeys */}
              <section
                className="space-y-2.5 rounded-2xl p-4 border"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
                      <Keyboard className="w-3.5 h-3.5" />
                      <span>Windows App Global Hotkeys (No Alt-Tab)</span>
                    </h3>
                    <p className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                      Copy emotes even while your RP game window has focus
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full border"
                      style={
                        isElectron
                          ? {
                              background: 'var(--success-bg)',
                              borderColor: 'var(--success-border)',
                              color: 'var(--success-ink)',
                            }
                          : {
                              background: 'var(--me-bg)',
                              borderColor: 'var(--hairline)',
                              color: 'var(--ink-muted)',
                            }
                      }
                    >
                      {isElectron ? 'Windows App Active' : 'Works in .exe'}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={globalHotkeysEnabled}
                      data-checked={globalHotkeysEnabled}
                      onClick={onToggleGlobalHotkeys}
                      className="apple-switch"
                      aria-label="Toggle Global System Hotkeys"
                    >
                      <span className="apple-switch-thumb" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div
                    className="rounded-xl px-3 py-2 border flex items-center justify-between gap-2"
                    style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)' }}
                  >
                    <span style={{ color: 'var(--ink-muted)' }}>Next Emote</span>
                    <kbd className="font-mono-cmd text-[10.5px] font-semibold">Ctrl+Shift+C</kbd>
                  </div>
                  <div
                    className="rounded-xl px-3 py-2 border flex items-center justify-between gap-2"
                    style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline)' }}
                  >
                    <span style={{ color: 'var(--ink-muted)' }}>Top Macro</span>
                    <kbd className="font-mono-cmd text-[10.5px] font-semibold">Ctrl+Shift+M</kbd>
                  </div>
                </div>
              </section>

              <div
                className="rounded-xl px-3.5 py-2.5 border flex items-start gap-2 text-xs"
                style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--ink)' }}
              >
                <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                <span>
                  Tip: Double-click any lesson title, lore detail, step, homework, or emote card to edit it right on the page.
                </span>
              </div>
            </div>
          )}

          {/* TAB 3: SAVE FILE, BACKUPS & LESSON PACKS */}
          {tab === 'backup' && (
            <div className="space-y-4">
              <section
                className="space-y-3 rounded-2xl p-4 border"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
                    <HardDrive className="w-3.5 h-3.5" />
                    <span>Automatic Save Protection</span>
                  </h3>
                  <span
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border"
                    style={
                      diskSyncStatus === 'synced'
                        ? {
                            background: 'var(--success-bg)',
                            borderColor: 'var(--success-border)',
                            color: 'var(--success-ink)',
                          }
                        : {
                            background: 'var(--me-bg)',
                            borderColor: 'var(--hairline)',
                            color: 'var(--ink-muted)',
                          }
                    }
                  >
                    {diskSyncStatus === 'synced'
                      ? 'Auto-saved to folio-data.json'
                      : diskSyncStatus === 'syncing'
                        ? 'Saving...'
                        : diskSyncStatus === 'error'
                            ? 'Disk save needs attention'
                            : 'Browser storage active'}
                  </span>
                </div>

                <div className="text-xs font-medium tabular-nums" style={{ color: 'var(--ink)' }}>
                  {customCount} Custom · {editedCount} Edited · {favoriteCount} Saved · {taughtCount} Taught
                </div>

                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  Your Folio writes changes atomically to <code className="font-mono-cmd">folio-data.json</code> alongside an automatic rotating recovery copy in{' '}
                  <code className="font-mono-cmd">folio-data.backup.json</code>.
                </p>

                {isElectron && dataPath && (
                  <div
                    className="rounded-xl px-3 py-2 border flex items-center justify-between gap-2 text-xs"
                    style={{ background: 'var(--me-bg)', borderColor: 'var(--hairline-strong)' }}
                  >
                    <span className="font-mono-cmd truncate" style={{ color: 'var(--ink-muted)' }} title={dataPath}>
                      {dataPath}
                    </span>
                    <button
                      type="button"
                      onClick={() => void getDesktopBridge()?.openDataFolder()}
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border folio-hover"
                      style={{
                        background: 'var(--surface-subtle)',
                        borderColor: 'var(--hairline-strong)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      <span>Open Folder</span>
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onExportBackup}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border folio-hover"
                    style={{
                      background: 'var(--me-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Full Backup (.json)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border folio-hover"
                    style={{
                      background: 'var(--me-bg)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Restore Backup (.json)</span>
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onImportBackupFile(file);
                      e.target.value = '';
                    }}
                  />
                </div>
              </section>

              <section
                className="rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
              >
                <div>
                  <h3 className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
                    <Package className="w-3.5 h-3.5" />
                    <span>Share &amp; Merge Faculty Lesson Packs</span>
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                    Export or import specific lessons without overwriting your personal progress or theme.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLessonExchange();
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs folio-cta shrink-0"
                >
                  Open Pack Exchange
                </button>
              </section>

              <section
                className="rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-semibold flex items-center gap-1.5" style={{ color: 'var(--ink)' }}>
                    <Trash2 className="w-3.5 h-3.5" style={{ color: 'var(--danger-ink)' }} />
                    <span>Default Curriculum Library</span>
                  </h3>
                  <p className="text-xs mt-0.5 tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                    {totalBuiltinCount - hiddenBuiltinCount} of {totalBuiltinCount} built-in default lessons visible
                    {hiddenBuiltinCount > 0 ? ` (${hiddenBuiltinCount} removed)` : ''}. Custom lessons are never affected.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {hiddenBuiltinCount > 0 && (
                    <button
                      type="button"
                      onClick={onRestoreAllDefaultLessons}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border folio-hover"
                      style={{
                        background: 'var(--me-bg)',
                        borderColor: 'var(--hairline-strong)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restore All Defaults</span>
                    </button>
                  )}
                  {hiddenBuiltinCount < totalBuiltinCount && (
                    <button
                      type="button"
                      onClick={onDeleteAllDefaultLessons}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border folio-hover"
                      style={{
                        background: 'var(--danger-bg)',
                        borderColor: 'var(--danger-border)',
                        color: 'var(--danger-ink)',
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete All Default Lessons</span>
                    </button>
                  )}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
