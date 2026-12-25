import { useDialogFocus } from '../hooks/useDialogFocus';
import { Check, Moon, Sun, X } from 'lucide-react';
import { HOGWARTS_CREST_FILE, HOUSE_THEMES, HOUSE_THEME_ORDER, getCrestUrl } from '../data/themes';
import type {
  ChatFormatStyle,
  HouseTheme,
  SubjectCurriculum,
  SubjectId,
  SurfaceMode,
} from '../types/curriculum';
import { CHAT_FORMAT_PRESETS, formatEmoteForChat } from '../utils/chatFormat';
import { EmbossedWaxSeal } from './HogwartsHeraldry';

interface AppointmentLetterModalProps {
  isOpen: boolean;
  isFirstRun: boolean;
  curriculum: SubjectCurriculum[];
  professorName: string;
  primarySubjectId: SubjectId;
  houseTheme: HouseTheme;
  surfaceMode: SurfaceMode;
  chatFormat: ChatFormatStyle;
  customChatPrefix: string;
  onChangeProfessorName: (name: string) => void;
  onChangePrimarySubject: (subjectId: SubjectId) => void;
  onChangeHouse: (house: HouseTheme) => void;
  onSetSurface: (mode: SurfaceMode) => void;
  onChangeChatFormat: (format: ChatFormatStyle) => void;
  onChangeCustomChatPrefix: (prefix: string) => void;
  onComplete: (switchToPrimarySubject: boolean) => void;
  onClose: () => void;
}

export function AppointmentLetterModal({
  isOpen,
  isFirstRun,
  curriculum,
  professorName,
  primarySubjectId,
  houseTheme,
  surfaceMode,
  chatFormat,
  customChatPrefix,
  onChangeProfessorName,
  onChangePrimarySubject,
  onChangeHouse,
  onSetSurface,
  onChangeChatFormat,
  onChangeCustomChatPrefix,
  onComplete,
  onClose,
}: AppointmentLetterModalProps) {
  const dialogRef = useDialogFocus(isOpen);
  if (!isOpen) return null;

  const previewLine = formatEmoteForChat(
    '/me taps the oak lectern twice as silver ink settles across the blackboard',
    chatFormat,
    customChatPrefix
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Hogwarts Faculty Appointment Letter"
    >
      <div
        className="apple-popover w-full max-w-xl max-h-[90vh] rounded-2xl flex flex-col overflow-hidden"
        style={{ borderColor: 'var(--accent-border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Formal Seal Banner */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between gap-3"
          style={{
            borderColor: 'var(--hairline)',
            background: 'linear-gradient(135deg, var(--accent-soft), transparent 75%)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={getCrestUrl(HOGWARTS_CREST_FILE)}
              alt="Hogwarts Crest"
              className="w-11 h-11 rounded-full object-cover border shrink-0 shadow-sm"
              style={{ borderColor: 'var(--accent-border)' }}
            />
            <div className="min-w-0">
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-ink)' }}
              >
                Hogwarts School of Witchcraft &amp; Wizardry
              </p>
              <h2 className="font-cinzel text-lg font-semibold truncate" style={{ color: 'var(--ink)' }}>
                Faculty Appointment Letter
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="apple-icon-btn w-8 h-8 shrink-0"
            aria-label="Close appointment letter"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
          <p className="font-epigraph italic text-[15px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            “Welcome to your lectern. Personalize how your name, department, castle chambers, and RP
            emotes appear—reopen this letter anytime from Tools or Settings.”
          </p>

          {/* 1. Professor Identity & Primary Subject */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                Professor Name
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

          {/* 2. House Palette & Surface */}
          <div
            className="rounded-xl p-3.5 border space-y-3"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Chamber Palette &amp; Reading Surface
              </span>
              <div className="apple-segmented">
                <button
                  type="button"
                  data-active={surfaceMode === 'dark'}
                  onClick={() => onSetSurface('dark')}
                  className="apple-segmented-item px-2.5 py-1 text-xs inline-flex items-center gap-1"
                >
                  <Moon className="w-3 h-3" />
                  <span>Dark Desk</span>
                </button>
                <button
                  type="button"
                  data-active={surfaceMode === 'parchment'}
                  onClick={() => onSetSurface('parchment')}
                  className="apple-segmented-item px-2.5 py-1 text-xs inline-flex items-center gap-1"
                >
                  <Sun className="w-3 h-3" />
                  <span>Parchment</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {HOUSE_THEME_ORDER.map((id) => {
                const meta = HOUSE_THEMES[id];
                const active = id === houseTheme;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeHouse(id)}
                    className="rounded-xl px-2 py-2 border flex flex-col items-center gap-1.5 text-center transition-colors"
                    style={{
                      background: active ? 'var(--accent-soft)' : 'var(--me-bg)',
                      borderColor: active ? 'var(--accent-border)' : 'var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full border flex items-center justify-center"
                      style={{ background: meta.swatchGradient, borderColor: 'var(--hairline-strong)' }}
                    >
                      {active && <Check className="w-3 h-3 text-white drop-shadow" />}
                    </span>
                    <span className="text-[11px] font-medium truncate w-full">{meta.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Server RP Chat Style */}
          <div
            className="rounded-xl p-3.5 border space-y-2.5"
            style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                RP Server Emote Format
              </span>
              <span className="text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                Applies automatically on every copy
              </span>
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
                    className="px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors"
                    style={{
                      background: active ? 'var(--accent-soft)' : 'var(--me-bg)',
                      borderColor: active ? 'var(--accent-border)' : 'var(--hairline)',
                      color: active ? 'var(--accent-ink)' : 'var(--ink)',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {chatFormat === 'custom' && (
              <label className="block space-y-1 pt-0.5">
                <span className="text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                  Custom Emote Command Prefix
                </span>
                <input
                  type="text"
                  value={customChatPrefix}
                  onChange={(e) => onChangeCustomChatPrefix(e.target.value)}
                  placeholder="e.g. /act or /emote"
                  className="w-full font-mono-cmd rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                />
              </label>
            )}

            <div
              className="rounded-lg px-3 py-2 border font-mono-cmd text-xs break-words"
              style={{
                background: 'var(--me-bg)',
                borderColor: 'var(--hairline)',
                color: 'var(--me-ink)',
              }}
            >
              {previewLine}
            </div>
          </div>

          <div
            className="text-[11.5px] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-0.5"
            style={{ color: 'var(--ink-subtle)' }}
          >
            <span>⌘K Search</span>
            <span>·</span>
            <span>P Present</span>
            <span>·</span>
            <span>H Mini HUD</span>
            <span>·</span>
            <span>R 1–100 Roll</span>
            <span>·</span>
            <span>? Shortcuts</span>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3.5 border-t flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline)', background: 'var(--surface-subtle)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl text-xs font-medium folio-hover"
            style={{ color: 'var(--ink-muted)' }}
          >
            {isFirstRun ? 'Skip for now' : 'Close'}
          </button>

          <div className="flex items-center gap-2.5">
            <EmbossedWaxSeal size="sm" label="H" />
            <button
              type="button"
              onClick={() => onComplete(true)}
              className="wax-seal-pill px-4 py-2 rounded-full text-xs font-semibold hover:brightness-110 active:scale-[0.99] transition-all"
            >
              {isFirstRun ? 'Seal & Open Folio' : 'Save Faculty Profile'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
