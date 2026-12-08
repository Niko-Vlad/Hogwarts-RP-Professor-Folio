import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Clock, Pencil, Plus, Sparkles, Star, X } from 'lucide-react';
import { CASTLE_ROOMS, HOUSE_THEMES } from '../data/themes';
import { CASTLE_SIGHTINGS, SUBJECT_SIGHTINGS } from '../data/castleSightings';
import type {
  FlattenedLesson,
  HouseTheme,
  SubjectCurriculum,
  SubjectId,
  YearBandKey,
} from '../types/curriculum';
import { CrestMedallion } from './HogwartsHeraldry';
import { SubjectIcon } from './SubjectIcon';

export type LessonFilter = 'all' | 'favs' | 'custom' | 'untaught' | 'taught';

interface SidebarProps {
  curriculum: SubjectCurriculum[];
  allLessons: FlattenedLesson[];
  visibleLessons: FlattenedLesson[];
  recentLessons: FlattenedLesson[];
  houseTheme: HouseTheme;
  activeSubjectId: SubjectId;
  activeYearKey: YearBandKey;
  yearLabels: Record<YearBandKey, string>;
  activeTopicId: string;
  taughtIds: Set<string>;
  taughtCounts: Record<string, number>;
  favoriteIds: Set<string>;
  lessonFilter: LessonFilter;
  liveMode: boolean;
  sidebarCollapsed: boolean;
  onChangeFilter: (filter: LessonFilter) => void;
  onSelectSubject: (id: SubjectId) => void;
  onSelectYear: (yk: YearBandKey) => void;
  onSelectLesson: (lesson: FlattenedLesson) => void;
  onToggleFavorite: (id: string) => void;
  onCreateNewLesson: () => void;
  onClearSearch: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const YEAR_BANDS: { key: YearBandKey; label: string }[] = [
  { key: 'y12', label: 'Years 1–2' },
  { key: 'y34', label: 'Years 3–4' },
  { key: 'y57', label: 'Years 5–7' },
];

export function Sidebar({
  curriculum,
  allLessons,
  visibleLessons,
  recentLessons,
  houseTheme,
  activeSubjectId,
  activeYearKey,
  yearLabels,
  activeTopicId,
  taughtIds,
  taughtCounts,
  favoriteIds,
  lessonFilter,
  liveMode,
  sidebarCollapsed,
  onChangeFilter,
  onSelectSubject,
  onSelectYear,
  onSelectLesson,
  onToggleFavorite,
  onCreateNewLesson,
  onClearSearch,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [whisperSeed, setWhisperSeed] = useState(0);
  const switcherRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWhisperSeed((s) => s + 1);
    }, 90_000);
    return () => window.clearInterval(id);
  }, []);

  const sightingsPool = useMemo(
    () => [...(SUBJECT_SIGHTINGS[activeSubjectId] ?? []), ...CASTLE_SIGHTINGS],
    [activeSubjectId]
  );
  const activeWhisper = sightingsPool[whisperSeed % sightingsPool.length];

  useEffect(() => {
    if (!switcherOpen) return;
    const onDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSwitcherOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [switcherOpen]);

  if (liveMode) return null;

  const activeSubject = curriculum.find((s) => s.id === activeSubjectId);
  const customOrEditedCount = allLessons.filter((l) => l.isCustom || l.isEdited).length;
  const isSmartView = lessonFilter === 'favs' || lessonFilter === 'custom';
  const houseMeta = HOUSE_THEMES[houseTheme];
  const castleRoom = CASTLE_ROOMS[activeSubjectId];

  const activeSubjectLessons = allLessons.filter((l) => l.subjectId === activeSubjectId);
  const activeSubjectTaught = activeSubjectLessons.filter((l) => taughtIds.has(l.id)).length;

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (visibleLessons.length === 0) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = visibleLessons.findIndex((l) => l.id === activeTopicId);
      const nextIdx =
        e.key === 'ArrowDown'
          ? Math.min(visibleLessons.length - 1, idx + 1)
          : Math.max(0, idx <= 0 ? 0 : idx - 1);
      const targetLesson = visibleLessons[nextIdx];
      if (targetLesson) onSelectLesson(targetLesson);
    }
  };

  const body = (
    <div className="flex flex-col h-full">
      {/* Top Collection Tabs + Department Grid Switcher */}
      <div
        className="px-3 pt-3 pb-2.5 space-y-2.5 border-b shrink-0"
        style={{ borderColor: 'var(--hairline)' }}
      >
        <div className="flex items-center gap-1.5">
          <div className="apple-segmented flex-1 min-w-0">
            <button
              type="button"
              data-active={!isSmartView}
              onClick={() => {
                onClearSearch();
                onChangeFilter('all');
              }}
              className="apple-segmented-item flex-1 py-1 px-1.5 text-[11.5px]"
            >
              Subjects
            </button>
            <button
              type="button"
              data-active={lessonFilter === 'favs'}
              onClick={() => {
                onClearSearch();
                onChangeFilter('favs');
              }}
              className="apple-segmented-item flex-1 py-1 px-1.5 text-[11.5px] inline-flex items-center justify-center gap-1"
            >
              <span>★ Saved</span>
              {favoriteIds.size > 0 && (
                <span className="tabular-nums opacity-80">({favoriteIds.size})</span>
              )}
            </button>
            <button
              type="button"
              data-active={lessonFilter === 'custom'}
              onClick={() => {
                onClearSearch();
                onChangeFilter('custom');
              }}
              className="apple-segmented-item flex-1 py-1 px-1.5 text-[11.5px] inline-flex items-center justify-center gap-1"
            >
              <span>Mine</span>
              {customOrEditedCount > 0 && (
                <span className="tabular-nums opacity-80">({customOrEditedCount})</span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden apple-icon-btn w-7 h-7 shrink-0 border"
            style={{ borderColor: 'var(--hairline)' }}
            aria-label="Close Sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Department Selector + New Custom Button */}
        <div className="flex items-center gap-1.5">
          <div ref={switcherRef} className="relative flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSwitcherOpen((o) => !o)}
              aria-expanded={switcherOpen}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13px] font-semibold border folio-hover"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: switcherOpen ? 'var(--accent-border)' : 'var(--hairline-strong)',
                color: 'var(--ink)',
              }}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span style={{ color: 'var(--accent-ink)' }}>
                  <SubjectIcon subjectId={activeSubjectId} className="w-4 h-4 shrink-0" />
                </span>
                <span className="truncate">{activeSubject?.name ?? 'Choose Subject'}</span>
              </span>
              <span className="flex items-center gap-1.5 shrink-0">
                <span className="text-[11px] font-normal tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  {activeSubjectTaught}/{activeSubjectLessons.length}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${switcherOpen ? 'rotate-180' : ''}`}
                  style={{ color: 'var(--ink-muted)' }}
                />
              </span>
            </button>

            {switcherOpen && (
              <div
                role="listbox"
                aria-label="12 Hogwarts Departments"
                className="apple-popover absolute left-0 top-full mt-1.5 w-[min(350px,calc(100vw-2rem))] rounded-2xl p-2.5 z-50 space-y-2.5"
              >
                <div className="flex items-center justify-between px-1">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    12 Hogwarts Departments
                  </span>
                  <span className="text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                    {allLessons.length} Lessons
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  {curriculum.map((subj) => {
                    const active = subj.id === activeSubjectId && !isSmartView;
                    const subjLessons = allLessons.filter((l) => l.subjectId === subj.id);
                    const count = subjLessons.filter((l) => taughtIds.has(l.id)).length;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => {
                          onSelectSubject(subj.id);
                          setSwitcherOpen(false);
                        }}
                        className="flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl text-xs text-left border folio-hover"
                        style={{
                          background: active ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                          borderColor: active ? 'var(--accent-border)' : 'var(--hairline)',
                          color: 'var(--ink)',
                        }}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span style={{ color: active ? 'var(--accent-ink)' : 'var(--ink-muted)' }}>
                            <SubjectIcon subjectId={subj.id} className="w-3.5 h-3.5 shrink-0" />
                          </span>
                          <span className={`truncate ${active ? 'font-semibold' : 'font-medium'}`}>
                            {subj.shortName}
                          </span>
                        </span>
                        <span
                          className="text-[10.5px] tabular-nums shrink-0"
                          style={{ color: active ? 'var(--accent-ink)' : 'var(--ink-subtle)' }}
                        >
                          {count}/{subjLessons.length}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {recentLessons.length > 0 && (
                  <div className="pt-2 border-t space-y-1" style={{ borderColor: 'var(--hairline)' }}>
                    <div className="px-1 text-[11px] font-semibold" style={{ color: 'var(--ink-subtle)' }}>
                      Recently Viewed
                    </div>
                    {recentLessons.slice(0, 3).map((rl) => (
                      <button
                        key={`sw-rec-${rl.id}`}
                        type="button"
                        onClick={() => {
                          onSelectLesson(rl);
                          setSwitcherOpen(false);
                        }}
                        className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs text-left folio-hover"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Clock className="w-3 h-3 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                          <span className="truncate font-medium" style={{ color: 'var(--ink)' }}>
                            {rl.title}
                          </span>
                        </span>
                        <span className="text-[10.5px] shrink-0" style={{ color: 'var(--ink-subtle)' }}>
                          {rl.subjectName}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onCreateNewLesson();
              onCloseMobile();
            }}
            title="Create New Custom Lesson"
            aria-label="New Custom Lesson"
            className="h-[34px] px-2.5 rounded-xl border inline-flex items-center gap-1 text-xs font-semibold shrink-0 folio-hover"
            style={{
              background: 'var(--surface-elevated)',
              borderColor: 'var(--hairline-strong)',
              color: 'var(--accent-ink)',
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New</span>
          </button>
        </div>

        {/* Readable Year Band Segmented Tabs */}
        {!isSmartView && (
          <div className="apple-segmented w-full">
            {YEAR_BANDS.map((band) => {
              const active = band.key === activeYearKey;
              return (
                <button
                  key={band.key}
                  type="button"
                  data-active={active}
                  onClick={() => onSelectYear(band.key)}
                  title={yearLabels[band.key]}
                  className="apple-segmented-item flex-1 py-1 text-[11.5px] text-center"
                >
                  {band.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* High-Contrast Numbered Lesson List */}
      <div
        tabIndex={0}
        onKeyDown={handleListKeyDown}
        aria-label="Lessons list (use Up/Down arrows or drag onto Tools to queue)"
        className="flex-1 overflow-y-auto p-2 space-y-1 focus:outline-none"
      >
        {visibleLessons.length === 0 ? (
          <div className="px-3 py-10 text-center space-y-2">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {lessonFilter === 'favs'
                ? 'No saved favourite lessons yet. Click the ★ Save button on any lesson.'
                : lessonFilter === 'custom'
                  ? 'No custom or edited lessons yet. Click "+ New" above or "Edit" on any lesson.'
                  : 'No lessons found.'}
            </p>
          </div>
        ) : (
          visibleLessons.map((l, idx) => {
            const selected = l.id === activeTopicId;
            const taught = taughtIds.has(l.id);
            const fav = favoriteIds.has(l.id);

            return (
              <div
                key={l.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/x-hogwarts-lesson-id', l.id);
                  e.dataTransfer.setData('text/plain', l.id);
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                title={`${l.title}${isSmartView ? ` (${l.subjectName} · ${l.yearLabel})` : ''} · Drag onto Tools to queue`}
                className="group relative rounded-xl pl-3 pr-2 py-2 border transition-colors flex items-start justify-between gap-2 cursor-grab active:cursor-grabbing folio-hover overflow-hidden"
                style={{
                  background: selected ? 'var(--accent-soft)' : 'transparent',
                  borderColor: selected ? 'var(--accent-border)' : 'transparent',
                }}
              >
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => {
                    onSelectLesson(l);
                    onCloseMobile();
                  }}
                  className="min-w-0 flex-1 text-left flex items-start gap-2"
                >
                  <span
                    className="mt-0.5 text-[11px] font-mono-cmd tabular-nums shrink-0 w-4 text-right"
                    style={{ color: selected ? 'var(--accent-ink)' : 'var(--ink-subtle)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <span
                      className="text-[13px] leading-snug line-clamp-2 block"
                      style={{
                        color: 'var(--ink)',
                        fontWeight: selected ? 600 : 500,
                      }}
                    >
                      {l.title}
                    </span>

                    {(isSmartView || taught || l.isCustom || l.isEdited) && (
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        {isSmartView && (
                          <span className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                            {l.subjectName} · {l.yearLabel}
                          </span>
                        )}
                        {(taughtCounts[l.id] ?? (taught ? 1 : 0)) > 0 && (
                          <span
                            className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.2 rounded tabular-nums"
                            style={{ background: 'var(--success-bg)', color: 'var(--success-ink)' }}
                          >
                            <Check className="w-2.5 h-2.5" />
                            {(taughtCounts[l.id] ?? 1) > 1
                              ? `Taught ×${taughtCounts[l.id]}`
                              : 'Taught'}
                          </span>
                        )}
                        {l.isCustom && (
                          <span
                            className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.2 rounded"
                            style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
                          >
                            Custom
                          </span>
                        )}
                        {!l.isCustom && l.isEdited && (
                          <span
                            className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.2 rounded"
                            style={{ background: 'var(--info-bg)', color: 'var(--info-ink)' }}
                          >
                            <Pencil className="w-2.5 h-2.5" />
                            Edited
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(l.id);
                  }}
                  title={fav ? 'Remove from Saved' : 'Save to Favourites'}
                  aria-label={fav ? 'Remove from Saved' : 'Save to Favourites'}
                  className={`mt-0.5 p-1 rounded-md transition-opacity shrink-0 ${
                    fav ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'
                  }`}
                  style={{ color: fav ? 'var(--accent-ink)' : 'var(--ink-muted)' }}
                >
                  <Star className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Living Portrait Plaque — House Crest, Castle Wing & Sightings */}
      <footer
        className="p-2.5 border-t shrink-0"
        style={{ borderColor: 'var(--hairline-strong)', background: 'var(--sidebar-bg)' }}
      >
        <button
          type="button"
          onClick={() => setWhisperSeed((s) => s + 1)}
          title="Living Castle Plaque — click for another Hogwarts sighting"
          className="w-full text-left rounded-xl p-2.5 border transition-colors folio-hover relative overflow-hidden space-y-1.5"
          style={{
            background: 'var(--surface-elevated)',
            borderColor: 'var(--accent-border)',
            boxShadow: 'inset 0 0 0 1px var(--hairline)',
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <CrestMedallion houseTheme={houseTheme} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <span className="font-cinzel text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                  {houseMeta.name}
                </span>
                <Sparkles className="w-3 h-3 shrink-0 opacity-75" style={{ color: 'var(--accent-ink)' }} />
              </div>
              <div className="truncate text-[10.5px] font-semibold" style={{ color: 'var(--accent-ink)' }}>
                {castleRoom.wing}
              </div>
            </div>
          </div>
          <p
            key={whisperSeed}
            className="font-epigraph italic text-[11.5px] leading-snug pt-1 border-t line-clamp-2"
            style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
          >
            “{activeWhisper}”
          </p>
        </button>
      </footer>
    </div>
  );

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="no-print fixed inset-0 bg-black/55 backdrop-blur-xs z-40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`no-print fixed lg:sticky inset-y-0 lg:top-[52px] left-0 z-50 lg:z-20 w-[276px] shrink-0 lg:h-[calc(100vh-52px)] border-r transform transition-transform duration-200 ease-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${sidebarCollapsed ? 'lg:hidden' : 'lg:translate-x-0 lg:block'}`}
        style={{ background: 'var(--sidebar-bg)', borderColor: 'var(--hairline-strong)' }}
      >
        {body}
      </aside>
    </>
  );
}
