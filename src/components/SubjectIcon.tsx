import type { SubjectId } from '../types/curriculum';

interface SubjectIconProps {
  subjectId: SubjectId;
  className?: string;
}

export function SubjectIcon({ subjectId, className = 'w-4 h-4 shrink-0' }: SubjectIconProps) {
  switch (subjectId) {
    case 'charms':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 20L15 9m0 0l2-2m-2 2l1.5-4.5M15 9l4.5 1.5M9 5l.5-2M5 9l-2 .5" />
        </svg>
      );
    case 'dada':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.5l2 2 3.5-4" />
        </svg>
      );
    case 'potions':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 10h12v2a6 6 0 01-12 0v-2zM5 10h14M8 18l-1 3m9-3l1 3M10 6c0-1 1-1.5 1-2.5M14 7c0-1 1-1.5 1-2.5" />
        </svg>
      );
    case 'transfiguration':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a2 2 0 10-2-2 4 4 0 004 4 6 6 0 00-6-6 8 8 0 008 8 9 9 0 00-9-9" />
        </svg>
      );
    case 'herbology':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 19c2-7 8-12 14-14-1 7-6 13-14 14zM5 19l6-6" />
        </svg>
      );
    case 'history':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 5c-4 1-9 5-11 11l-3 3 3-1c4-1 9-5 11-13zM8 16l-2-2" />
        </svg>
      );
    case 'astronomy':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 13l13-7 3 5-13 7-3-5zM10 15l-3 6m5-6l3 6" />
        </svg>
      );
    case 'flying':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 20L17 7m0 0l2-4 2 2-4 2zm-9 9l-3 5m5-3l-2 4" />
        </svg>
      );
    case 'beasts':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 5c1 4 1 8-2 13M12 4c1 5 1 9-1 15M17 6c1 4 0 8-2 12" />
        </svg>
      );
    case 'divination':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <circle cx="12" cy="10" r="6" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 19h8l-1.5-3h-5L8 19zM10 8.5a2 2 0 012-2" />
        </svg>
      );
    case 'muggle':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6m-5 3h4M12 3a6 6 0 00-3.5 10.8c.6.5 1 1.2 1 2.2h5c0-1 .4-1.7 1-2.2A6 6 0 0012 3z" />
        </svg>
      );
    case 'theory':
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5A2.5 2.5 0 016.5 4H12v16H6.5A2.5 2.5 0 014 17.5v-11zM20 6.5A2.5 2.5 0 0017.5 4H12v16h5.5a2.5 2.5 0 002.5-2.5v-11z" />
        </svg>
      );
  }
}
