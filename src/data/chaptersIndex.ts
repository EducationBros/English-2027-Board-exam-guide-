import { FIRST_FLIGHT_PROSE } from './chaptersFirstFlightProse';
import { FIRST_FLIGHT_POEMS } from './chaptersFirstFlightPoems';
import { FOOTPRINTS_CHAPTERS } from './chaptersFootprints';
import { ChapterNote } from '../types/english';

export const ALL_CHAPTERS: ChapterNote[] = [
  ...FIRST_FLIGHT_PROSE,
  ...FIRST_FLIGHT_POEMS,
  ...FOOTPRINTS_CHAPTERS
];

export const CATEGORY_LABELS = {
  'first-flight-prose': 'First Flight · Prose (9)',
  'first-flight-poems': 'First Flight · Poems (10)',
  footprints: 'Footprints Without Feet (9)'
} as const;
