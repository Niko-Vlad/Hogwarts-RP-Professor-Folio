import type { FlattenedLesson, SubjectCurriculum, YearBandKey } from '../types/curriculum';
import { CHARMS_CURRICULUM } from './subjects/charms';
import { DADA_CURRICULUM } from './subjects/dada';
import { POTIONS_CURRICULUM } from './subjects/potions';
import { TRANSFIGURATION_CURRICULUM } from './subjects/transfiguration';
import { HERBOLOGY_CURRICULUM } from './subjects/herbology';
import { HISTORY_CURRICULUM } from './subjects/history';
import { ASTRONOMY_CURRICULUM } from './subjects/astronomy';
import { FLYING_CURRICULUM } from './subjects/flying';
import { BEASTS_CURRICULUM } from './subjects/beasts';
import { DIVINATION_CURRICULUM } from './subjects/divination';
import { MUGGLE_CURRICULUM } from './subjects/muggle';
import { THEORY_CURRICULUM } from './subjects/theory';

export const YEAR_LABELS: Record<YearBandKey, string> = {
  y12: 'Years 1–2',
  y34: 'Years 3–4',
  y57: 'Years 5–7',
};

export const CURRICULUM: SubjectCurriculum[] = [
  CHARMS_CURRICULUM,
  DADA_CURRICULUM,
  POTIONS_CURRICULUM,
  TRANSFIGURATION_CURRICULUM,
  HERBOLOGY_CURRICULUM,
  HISTORY_CURRICULUM,
  ASTRONOMY_CURRICULUM,
  FLYING_CURRICULUM,
  BEASTS_CURRICULUM,
  DIVINATION_CURRICULUM,
  MUGGLE_CURRICULUM,
  THEORY_CURRICULUM,
];

export const ALL_LESSONS: FlattenedLesson[] = [];

for (const subj of CURRICULUM) {
  for (const yearKey of ['y12', 'y34', 'y57'] as YearBandKey[]) {
    const bandList = subj.years[yearKey];
    bandList.forEach((lesson, idx) => {
      ALL_LESSONS.push({
        ...lesson,
        subjectId: subj.id,
        subjectName: subj.name,
        yearKey,
        yearLabel: YEAR_LABELS[yearKey],
        indexInBand: idx + 1,
        bandTotal: bandList.length,
      });
    });
  }
}
