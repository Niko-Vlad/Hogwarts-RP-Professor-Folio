import { useDialogFocus } from '../hooks/useDialogFocus';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Copy,
  Download,
  GitCompare,
  Package,
  Search,
  Square,
  Upload,
  X,
} from 'lucide-react';
import { YEAR_LABELS } from '../data';
import type {
  FlattenedLesson,
  LessonPackFile,
  PackConflictResolution,
  PackImportEntry,
  SubjectCurriculum,
  SubjectId,
} from '../types/curriculum';
import {
  MAX_CODE_SHARE_LESSONS,
  buildLessonPack,
  compareLessonContent,
  downloadLessonPack,
  encodeLessonPackCode,
  parseLessonExchangeInput,
} from '../utils/lessonPack';

interface LessonExchangeModalProps {
  isOpen: boolean;
  initialTab?: 'export' | 'import';
  preselectCurrent?: boolean;
  initialImportPack?: LessonPackFile | null;
  curriculum: SubjectCurriculum[];
  allLessons: FlattenedLesson[];
  activeLesson: FlattenedLesson | null;
  activeSubjectId: SubjectId;
  favoriteIds: Set<string>;
  customLessonIds: Set<string>;
  editedBuiltinIds: Set<string>;
  professorName: string;
  onImportLessons: (
    entries: PackImportEntry[],
    builtinStrategy: 'custom-copy' | 'builtin-override',
    packTitle: string,
    authorName: string
  ) => void;
  onImportFullBackupFile: (file: File) => void;
  onNotify: (msg: string) => void;
  onClose: () => void;
}

export function LessonExchangeModal({
  isOpen,
  initialTab = 'export',
  preselectCurrent = false,
  initialImportPack = null,
  curriculum,
  allLessons,
  activeLesson,
  activeSubjectId,
  favoriteIds,
  customLessonIds,
  editedBuiltinIds,
  professorName,
  onImportLessons,
  onImportFullBackupFile,
  onNotify,
  onClose,
}: LessonExchangeModalProps) {
  const dialogRef = useDialogFocus(isOpen);
  const [tab, setTab] = useState<'export' | 'import'>(initialTab);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [searchText, setSearchText] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [packTitle, setPackTitle] = useState('Hogwarts Faculty Lesson Pack');
  const [titleEdited, setTitleEdited] = useState(false);
  const [authorName, setAuthorName] = useState(professorName.trim() || 'Hogwarts Professor');

  const [pasteInput, setPasteInput] = useState('');
  const [previewPack, setPreviewPack] = useState<LessonPackFile | null>(null);
  const [importSelectedIdx, setImportSelectedIdx] = useState<Set<number>>(new Set());
  const [conflictResolutions, setConflictResolutions] = useState<Record<number, PackConflictResolution>>({});
  const [expandedDiffIdx, setExpandedDiffIdx] = useState<Set<number>>(new Set());
  const [builtinStrategy, setBuiltinStrategy] = useState<'custom-copy' | 'builtin-override'>(
    'custom-copy'
  );
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  type PreviewItemStatus = {
    status: 'new' | 'clean' | 'identical' | 'conflict';
    localMatch?: FlattenedLesson;
    diffFields: string[];
  };

  const analyzePack = (pack: LessonPackFile): PreviewItemStatus[] => {
    const byId = new Map(allLessons.map((l) => [l.id, l]));
    const customByTitle = new Map(
      allLessons
        .filter((l) => customLessonIds.has(l.id))
        .map((l) => [`${l.subjectId}:${l.yearKey}:${l.title.trim().toLowerCase()}`, l])
    );

    return pack.lessons.map((item) => {
      if (item.origin === 'builtin' || item.origin === 'builtin-edit') {
        const localMatch = byId.get(item.sourceId);
        if (!localMatch) return { status: 'new', diffFields: [] };
        const diff = compareLessonContent(localMatch, item);
        if (diff.identical) {
          return { status: 'identical', localMatch, diffFields: [] };
        }
        if (editedBuiltinIds.has(item.sourceId)) {
          return { status: 'conflict', localMatch, diffFields: diff.diffFields };
        }
        return { status: 'clean', localMatch, diffFields: diff.diffFields };
      }

      const localCustomMatch =
        (byId.has(item.sourceId) && customLessonIds.has(item.sourceId)
          ? byId.get(item.sourceId)
          : undefined) ??
        customByTitle.get(`${item.subjectId}:${item.yearKey}:${item.title.trim().toLowerCase()}`);

      if (!localCustomMatch) {
        return { status: 'new', diffFields: [] };
      }
      const diff = compareLessonContent(localCustomMatch, item);
      if (diff.identical) {
        return { status: 'identical', localMatch: localCustomMatch, diffFields: [] };
      }
      return { status: 'conflict', localMatch: localCustomMatch, diffFields: diff.diffFields };
    });
  };

  const applyPackPreview = (pack: LessonPackFile) => {
    const analyzed = analyzePack(pack);
    const defaultSelected = new Set<number>();
    const defaultRes: Record<number, PackConflictResolution> = {};
    analyzed.forEach((info, idx) => {
      if (info.status !== 'identical') {
        defaultSelected.add(idx);
      }
      if (info.status === 'conflict') {
        defaultRes[idx] = 'keep-both';
      }
    });
    setPreviewPack(pack);
    setImportSelectedIdx(defaultSelected);
    setConflictResolutions(defaultRes);
    setExpandedDiffIdx(new Set());
    setBuiltinStrategy('custom-copy');
  };

  useEffect(() => {
    if (!isOpen) return;
    setTab(initialTab);
    setAuthorName(professorName.trim() || 'Hogwarts Professor');
    setSearchText('');
    setSubjectFilter('all');
    setTitleEdited(false);
    setImportError(null);
    setPasteInput('');

    if (initialImportPack) {
      applyPackPreview(initialImportPack);
    } else {
      setPreviewPack(null);
      setImportSelectedIdx(new Set());
      setConflictResolutions({});
      setExpandedDiffIdx(new Set());
    }

    if (preselectCurrent && activeLesson) {
      setSelectedIds(new Set([activeLesson.id]));
      setPackTitle(activeLesson.title);
    } else {
      const myCustomOrEdited = allLessons
        .filter((l) => customLessonIds.has(l.id) || editedBuiltinIds.has(l.id))
        .map((l) => l.id);
      if (myCustomOrEdited.length > 0) {
        setSelectedIds(new Set(myCustomOrEdited));
        setPackTitle('My Custom & Edited Lessons');
      } else if (activeLesson) {
        setSelectedIds(new Set([activeLesson.id]));
        setPackTitle(activeLesson.title);
      } else {
        setSelectedIds(new Set());
        setPackTitle('Hogwarts Faculty Lesson Pack');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialTab, preselectCurrent, initialImportPack]);

  const customAndEditedIds = useMemo(
    () =>
      allLessons
        .filter((l) => customLessonIds.has(l.id) || editedBuiltinIds.has(l.id))
        .map((l) => l.id),
    [allLessons, customLessonIds, editedBuiltinIds]
  );

  const currentSubjectLessons = useMemo(
    () => allLessons.filter((l) => l.subjectId === activeSubjectId),
    [allLessons, activeSubjectId]
  );

  const filteredExportLessons = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return allLessons.filter((l) => {
      if (subjectFilter !== 'all' && l.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.subjectName.toLowerCase().includes(q) ||
        l.canon.toLowerCase().includes(q)
      );
    });
  }, [allLessons, subjectFilter, searchText]);

  const selectedLessons = useMemo(
    () => allLessons.filter((l) => selectedIds.has(l.id)),
    [allLessons, selectedIds]
  );

  const subjectNameMap = useMemo(() => {
    const map = new Map<SubjectId, string>();
    for (const c of curriculum) map.set(c.id, c.name);
    return map;
  }, [curriculum]);

  const previewAnalysis = useMemo(
    () => (previewPack ? analyzePack(previewPack) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [previewPack, allLessons, customLessonIds, editedBuiltinIds]
  );

  const conflictIndices = useMemo(
    () =>
      previewAnalysis
        .map((info, idx) => (info.status === 'conflict' && importSelectedIdx.has(idx) ? idx : -1))
        .filter((idx) => idx >= 0),
    [previewAnalysis, importSelectedIdx]
  );

  if (!isOpen) return null;

  const applyScopePreset = (ids: string[], defaultTitle: string, nextSubjectFilter: 'all' | SubjectId) => {
    setSelectedIds(new Set(ids));
    setSubjectFilter(nextSubjectFilter);
    if (!titleEdited) setPackTitle(defaultTitle);
  };

  const toggleExportId = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDownloadPack = () => {
    if (selectedLessons.length === 0) return;
    const pack = buildLessonPack(selectedLessons, { packTitle, authorName });
    downloadLessonPack(pack);
    onNotify(`Downloaded "${pack.packTitle}" (${pack.lessons.length} lessons)`);
  };

  const handleCopyCode = async () => {
    if (selectedLessons.length === 0 || selectedLessons.length > MAX_CODE_SHARE_LESSONS) return;
    const pack = buildLessonPack(selectedLessons, { packTitle, authorName });
    const code = encodeLessonPackCode(pack);
    try {
      await navigator.clipboard.writeText(code);
      onNotify(`Copied share code for ${pack.lessons.length} lesson${pack.lessons.length === 1 ? '' : 's'}!`);
    } catch {
      onNotify('Clipboard copy blocked by browser — please download .folio-pack.json instead.');
    }
  };

  const handleLoadTextForImport = (rawText: string, sourceFile?: File) => {
    const res = parseLessonExchangeInput(rawText);
    if (!res.ok) {
      setImportError(res.error);
      return;
    }
    if (res.kind === 'backup') {
      if (sourceFile) {
        onClose();
        onImportFullBackupFile(sourceFile);
      } else {
        setImportError(
          'This looks like a full Folio backup file. Please load backup files via Settings -> Restore Backup JSON.'
        );
      }
      return;
    }
    setImportError(null);
    applyPackPreview(res.pack);
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      handleLoadTextForImport(text, file);
    } catch {
      setImportError('Could not read the selected file.');
    }
  };

  const hasNonConflictingBuiltinInPreview = previewPack
    ? previewPack.lessons.some(
        (l, idx) =>
          importSelectedIdx.has(idx) &&
          (l.origin === 'builtin' || l.origin === 'builtin-edit') &&
          previewAnalysis[idx]?.status !== 'conflict'
      )
    : false;

  const selectedImportEntries: PackImportEntry[] = previewPack
    ? previewPack.lessons
        .map((item, idx) => ({ item, idx }))
        .filter(({ idx }) => importSelectedIdx.has(idx))
        .map(({ item, idx }) => ({
          item,
          resolution:
            previewAnalysis[idx]?.status === 'conflict'
              ? (conflictResolutions[idx] ?? 'keep-both')
              : undefined,
        }))
    : [];

  const activeImportCount = selectedImportEntries.filter(
    (entry) => entry.resolution !== 'keep-mine'
  ).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Share and Exchange Lessons"
    >
      <div
        className="apple-popover w-full max-w-2xl max-h-[88vh] rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
            <h2 className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              Share &amp; Exchange Lessons
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="apple-segmented">
              <button
                type="button"
                data-active={tab === 'export'}
                onClick={() => setTab('export')}
                className="apple-segmented-item px-3 py-1 text-xs"
              >
                Share / Export
              </button>
              <button
                type="button"
                data-active={tab === 'import'}
                onClick={() => setTab('import')}
                className="apple-segmented-item px-3 py-1 text-xs"
              >
                Import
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

        {/* Export Tab */}
        {tab === 'export' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
            {/* Quick Scope Chips */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                Quick Selection
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeLesson && (
                  <button
                    type="button"
                    onClick={() => applyScopePreset([activeLesson.id], activeLesson.title, 'all')}
                    className="px-2.5 py-1 rounded-full text-xs border hover:brightness-110 transition-colors"
                    style={{
                      background: 'var(--surface-subtle)',
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    This Lesson (1)
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    applyScopePreset(customAndEditedIds, 'My Custom & Edited Lessons', 'all')
                  }
                  className="px-2.5 py-1 rounded-full text-xs border hover:brightness-110 transition-colors"
                  style={{
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  My Custom &amp; Edited ({customAndEditedIds.length})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyScopePreset(
                      currentSubjectLessons.map((l) => l.id),
                      `${subjectNameMap.get(activeSubjectId) ?? 'Subject'} Curriculum`,
                      activeSubjectId
                    )
                  }
                  className="px-2.5 py-1 rounded-full text-xs border hover:brightness-110 transition-colors"
                  style={{
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  {subjectNameMap.get(activeSubjectId) ?? 'Current Subject'} ({currentSubjectLessons.length})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyScopePreset(
                      allLessons.filter((l) => favoriteIds.has(l.id)).map((l) => l.id),
                      'Favourite Hogwarts Lessons',
                      'all'
                    )
                  }
                  className="px-2.5 py-1 rounded-full text-xs border hover:brightness-110 transition-colors"
                  style={{
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  ★ Favourites ({favoriteIds.size})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyScopePreset(
                      allLessons.map((l) => l.id),
                      'Complete Hogwarts Curriculum Pack',
                      'all'
                    )
                  }
                  className="px-2.5 py-1 rounded-full text-xs border hover:brightness-110 transition-colors"
                  style={{
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  All Lessons ({allLessons.length})
                </button>
              </div>
            </div>

            {/* Filter + Checklist */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 min-w-[180px]">
                  <Search
                    className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'var(--ink-subtle)' }}
                  />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Filter lessons..."
                    className="w-full rounded-lg pl-8 pr-2.5 py-1.5 text-xs border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  />
                </div>
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value as 'all' | SubjectId)}
                  className="rounded-lg px-2.5 py-1.5 text-xs border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }}
                >
                  <option value="all">
                    All Subjects
                  </option>
                  {curriculum.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds((prev) => {
                      const next = new Set(prev);
                      for (const l of filteredExportLessons) next.add(l.id);
                      return next;
                    });
                  }}
                  className="px-2 py-1.5 rounded-lg text-xs border folio-hover"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
                >
                  Select Shown
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIds(new Set())}
                  className="px-2 py-1.5 rounded-lg text-xs border folio-hover"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
                >
                  Clear
                </button>
              </div>

              <div
                className="max-h-52 overflow-y-auto rounded-xl border divide-y"
                style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
              >
                {filteredExportLessons.length === 0 ? (
                  <p className="p-4 text-xs italic text-center" style={{ color: 'var(--ink-subtle)' }}>
                    No lessons match this filter.
                  </p>
                ) : (
                  filteredExportLessons.map((l) => {
                    const checked = selectedIds.has(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => toggleExportId(l.id)}
                        className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left folio-hover"
                        style={{ borderColor: 'var(--hairline)' }}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {checked ? (
                            <CheckSquare className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                          ) : (
                            <Square className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
                          )}
                          <span className="min-w-0">
                            <span className="block text-xs font-medium truncate" style={{ color: 'var(--ink)' }}>
                              {l.title}
                            </span>
                            <span className="block text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                              {l.subjectName} · {l.yearLabel}
                            </span>
                          </span>
                        </span>
                        <span className="flex items-center gap-1 shrink-0">
                          {l.isCustom && (
                            <span
                              className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                              style={{ background: 'var(--accent-soft)', color: 'var(--accent-ink)' }}
                            >
                              Custom
                            </span>
                          )}
                          {!l.isCustom && l.isEdited && (
                            <span
                              className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                              style={{ background: 'var(--info-bg)', color: 'var(--info-ink)' }}
                            >
                              Edited
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Pack Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Pack Title
                </span>
                <input
                  type="text"
                  value={packTitle}
                  onChange={(e) => {
                    setPackTitle(e.target.value);
                    setTitleEdited(true);
                  }}
                  className="w-full rounded-lg px-3 py-1.5 text-xs border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }}
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Shared By
                </span>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full rounded-lg px-3 py-1.5 text-xs border focus:outline-none"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink)',
                  }}
                />
              </label>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs tabular-nums" style={{ color: 'var(--ink-subtle)' }}>
                {selectedLessons.length} lesson{selectedLessons.length === 1 ? '' : 's'} selected
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={selectedLessons.length === 0 || selectedLessons.length > MAX_CODE_SHARE_LESSONS}
                  onClick={handleCopyCode}
                  title={
                    selectedLessons.length > MAX_CODE_SHARE_LESSONS
                      ? `Share codes work best for up to ${MAX_CODE_SHARE_LESSONS} lessons — use .folio-pack.json for larger sets`
                      : 'Copy compact share code to paste on Discord or DM'
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border disabled:opacity-40"
                  style={{
                    background: 'var(--surface-subtle)',
                    borderColor: 'var(--hairline-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>
                    {selectedLessons.length > MAX_CODE_SHARE_LESSONS
                      ? `Share Code (≤${MAX_CODE_SHARE_LESSONS} only)`
                      : 'Copy Share Code'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={selectedLessons.length === 0}
                  onClick={handleDownloadPack}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs disabled:opacity-40 folio-cta"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .folio-pack.json ({selectedLessons.length})</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Import Tab */}
        {tab === 'import' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm" style={{ color: 'var(--ink)' }}>
            {!previewPack ? (
              <>
                <div
                  className="rounded-2xl border-2 border-dashed p-5 text-center space-y-2.5"
                  style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline-strong)' }}
                >
                  <Upload className="w-6 h-6 mx-auto" style={{ color: 'var(--accent-ink)' }} />
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    Choose a <code className="font-mono-cmd">.folio-pack.json</code> file shared by
                    another professor, or drag &amp; drop it anywhere onto the app window.
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,.folio-pack.json"
                    onChange={(e) => {
                      void handleFileChange(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border hover:brightness-110"
                    style={{
                      background: 'var(--me-bg)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Pack File...</span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    Or Paste Share Code
                  </span>
                  <textarea
                    rows={3}
                    value={pasteInput}
                    onChange={(e) => setPasteInput(e.target.value)}
                    placeholder="Paste HOGWARTS_FOLIO_PACK_V1:... or HOGWARTS_FOLIO_LESSON_V1:..."
                    className="w-full font-mono-cmd rounded-xl p-3 text-xs border focus:outline-none"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--hairline)',
                      color: 'var(--ink)',
                    }}
                  />
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => handleLoadTextForImport(pasteInput)}
                      className="px-3.5 py-1.5 rounded-xl text-xs folio-cta"
                    >
                      Preview Lessons
                    </button>
                  </div>
                </div>

                {importError && (
                  <p
                    className="rounded-xl px-3 py-2 text-xs border"
                    style={{
                      background: 'var(--danger-bg)',
                      borderColor: 'var(--danger-border)',
                      color: 'var(--danger-ink)',
                    }}
                  >
                    {importError}
                  </p>
                )}
              </>
            ) : (
              <>
                <div
                  className="rounded-xl p-3.5 border flex flex-wrap items-center justify-between gap-2"
                  style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
                >
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {previewPack.packTitle}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      Shared by {previewPack.authorName} · {previewPack.lessons.length} lesson
                      {previewPack.lessons.length === 1 ? '' : 's'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewPack(null);
                      setImportSelectedIdx(new Set());
                      setConflictResolutions({});
                      setExpandedDiffIdx(new Set());
                    }}
                    className="text-xs font-medium underline"
                    style={{ color: 'var(--accent-ink)' }}
                  >
                    Choose another pack
                  </button>
                </div>

                {conflictIndices.length > 0 && (
                  <div
                    className="rounded-xl p-3 border space-y-2"
                    style={{ background: 'rgba(245, 158, 11, 0.08)', borderColor: 'rgba(245, 158, 11, 0.38)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>
                          {conflictIndices.length} modified lesson conflict{conflictIndices.length === 1 ? '' : 's'} detected
                        </span>
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {(['keep-both', 'use-theirs', 'keep-mine'] as const).map((bulkMode) => (
                          <button
                            key={bulkMode}
                            type="button"
                            onClick={() => {
                              setConflictResolutions((prev) => {
                                const next = { ...prev };
                                for (const idx of conflictIndices) next[idx] = bulkMode;
                                return next;
                              });
                            }}
                            className="px-2 py-0.5 rounded-md text-[10.5px] font-medium border folio-hover"
                            style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
                          >
                            {bulkMode === 'keep-both'
                              ? 'All: Keep Both'
                              : bulkMode === 'use-theirs'
                                ? 'All: Use Theirs'
                                : 'All: Keep Mine'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-[11px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      You also edited {conflictIndices.length === 1 ? 'this lesson' : 'these lessons'}. Choose per row whether to keep both versions (safe default), replace yours with theirs, or keep yours and skip theirs.
                    </p>
                  </div>
                )}

                {hasNonConflictingBuiltinInPreview && (
                  <div
                    className="rounded-xl p-3 border space-y-2"
                    style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                  >
                    <div className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      How should non-conflicting built-in edits in this pack be imported?
                    </div>
                    <div className="apple-segmented w-full">
                      <button
                        type="button"
                        data-active={builtinStrategy === 'custom-copy'}
                        onClick={() => setBuiltinStrategy('custom-copy')}
                        className="apple-segmented-item flex-1 py-1.5 px-2 text-xs"
                      >
                        Add as Custom Copies (Safe Default)
                      </button>
                      <button
                        type="button"
                        data-active={builtinStrategy === 'builtin-override'}
                        onClick={() => setBuiltinStrategy('builtin-override')}
                        className="apple-segmented-item flex-1 py-1.5 px-2 text-xs"
                      >
                        Apply as Built-In Edits
                      </button>
                    </div>
                  </div>
                )}

                <div
                  className="max-h-64 overflow-y-auto rounded-xl border divide-y"
                  style={{ background: 'var(--surface-subtle)', borderColor: 'var(--hairline)' }}
                >
                  {previewPack.lessons.map((item, idx) => {
                    const checked = importSelectedIdx.has(idx);
                    const info = previewAnalysis[idx];
                    const isConflict = info?.status === 'conflict';
                    const isIdentical = info?.status === 'identical';
                    const resolution = conflictResolutions[idx] ?? 'keep-both';
                    const diffOpen = expandedDiffIdx.has(idx);

                    return (
                      <div key={`${item.sourceId}-${idx}`} style={{ borderColor: 'var(--hairline)' }}>
                        <div className="px-3 py-2 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setImportSelectedIdx((prev) => {
                                const next = new Set(prev);
                                if (next.has(idx)) next.delete(idx);
                                else next.add(idx);
                                return next;
                              });
                            }}
                            className="flex-1 min-w-0 flex items-center gap-2.5 text-left"
                          >
                            {checked ? (
                              <CheckSquare className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-ink)' }} />
                            ) : (
                              <Square className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-subtle)' }} />
                            )}
                            <span className="min-w-0">
                              <span className="block text-xs font-medium truncate" style={{ color: 'var(--ink)' }}>
                                {item.title}
                              </span>
                              <span className="block text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                                {subjectNameMap.get(item.subjectId) ?? item.subjectId} ·{' '}
                                {YEAR_LABELS[item.yearKey]}
                              </span>
                            </span>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {isConflict && (
                              <span className="text-[10.5px] px-2 py-0.5 rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-500 font-semibold">
                                Conflict
                              </span>
                            )}
                            {isIdentical && (
                              <span
                                className="text-[10.5px] px-2 py-0.5 rounded-full border"
                                style={{ borderColor: 'var(--hairline)', color: 'var(--ink-subtle)' }}
                              >
                                Identical (Skipped)
                              </span>
                            )}
                            <span
                              className="text-[10.5px] px-2 py-0.5 rounded-full border"
                              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
                            >
                              {item.origin === 'custom'
                                ? 'Custom'
                                : item.origin === 'builtin-edit'
                                  ? 'Built-In Edit'
                                  : 'Built-In'}
                            </span>
                          </div>
                        </div>

                        {isConflict && checked && (
                          <div className="px-3 pb-2.5 pl-9 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="apple-segmented">
                                {(['keep-both', 'use-theirs', 'keep-mine'] as const).map((opt) => (
                                  <button
                                    key={opt}
                                    type="button"
                                    data-active={resolution === opt}
                                    onClick={() =>
                                      setConflictResolutions((prev) => ({ ...prev, [idx]: opt }))
                                    }
                                    className="apple-segmented-item px-2 py-0.5 text-[11px]"
                                  >
                                    {opt === 'keep-both'
                                      ? 'Keep Both'
                                      : opt === 'use-theirs'
                                        ? 'Use Theirs'
                                        : 'Keep Mine'}
                                  </button>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setExpandedDiffIdx((prev) => {
                                    const next = new Set(prev);
                                    if (next.has(idx)) next.delete(idx);
                                    else next.add(idx);
                                    return next;
                                  });
                                }}
                                className="inline-flex items-center gap-1 text-[11px] font-medium hover:underline"
                                style={{ color: 'var(--accent-ink)' }}
                              >
                                <GitCompare className="w-3 h-3" />
                                <span>{diffOpen ? 'Hide Compare' : 'Compare'}</span>
                              </button>
                            </div>

                            {diffOpen && info.localMatch && (
                              <div
                                className="rounded-lg p-2.5 border text-[11px] space-y-1.5"
                                style={{ background: 'var(--surface-elevated)', borderColor: 'var(--hairline)' }}
                              >
                                <div style={{ color: 'var(--ink-subtle)' }}>
                                  Changed sections:{' '}
                                  <span style={{ color: 'var(--ink)' }}>{info.diffFields.join(' · ')}</span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  <div className="p-2 rounded border" style={{ borderColor: 'var(--hairline)' }}>
                                    <div className="font-semibold text-[10.5px] uppercase tracking-wider mb-1" style={{ color: 'var(--ink-subtle)' }}>
                                      Yours (Local)
                                    </div>
                                    <div className="font-medium truncate" style={{ color: 'var(--ink)' }}>
                                      {info.localMatch.title}
                                    </div>
                                    <p className="line-clamp-2 mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                                      {info.localMatch.opening.hook}
                                    </p>
                                  </div>
                                  <div className="p-2 rounded border" style={{ borderColor: 'var(--hairline)' }}>
                                    <div className="font-semibold text-[10.5px] uppercase tracking-wider mb-1" style={{ color: 'var(--accent-ink)' }}>
                                      Theirs ({previewPack.authorName})
                                    </div>
                                    <div className="font-medium truncate" style={{ color: 'var(--ink)' }}>
                                      {item.title}
                                    </div>
                                    <p className="line-clamp-2 mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                                      {item.opening.hook}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11.5px]" style={{ color: 'var(--ink-subtle)' }}>
                    Merge-safe: your seals, favourites, schedule, theme, and logbook stay untouched.
                  </span>
                  <button
                    type="button"
                    disabled={activeImportCount === 0}
                    onClick={() => {
                      onImportLessons(
                        selectedImportEntries,
                        builtinStrategy,
                        previewPack.packTitle,
                        previewPack.authorName
                      );
                      onClose();
                    }}
                    className="px-4 py-2 rounded-xl text-xs disabled:opacity-40 folio-cta"
                  >
                    Import {activeImportCount} Lesson{activeImportCount === 1 ? '' : 's'}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
