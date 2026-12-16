import { getNoteReadingStats } from '@/activities/notes/utils/getNoteReadingStats';

describe('getNoteReadingStats', () => {
  it('should return zero words and minutes for an empty note', () => {
    expect(getNoteReadingStats('')).toEqual({ wordCount: 0, readingMinutes: 0 });
    expect(getNoteReadingStats('   \n\t ')).toEqual({
      wordCount: 0,
      readingMinutes: 0,
    });
  });

  it('should count words across lines and extra spaces', () => {
    expect(
      getNoteReadingStats('Call  Acme back\non Friday about the renewal'),
    ).toEqual({ wordCount: 8, readingMinutes: 1 });
  });

  it('should not count punctuation-only tokens as words', () => {
    expect(getNoteReadingStats('Budget - approved ... next: legal')).toEqual({
      wordCount: 4,
      readingMinutes: 1,
    });
  });

  it('should count words in other scripts', () => {
    expect(getNoteReadingStats('Réunion avec l’équipe à Zürich')).toEqual({
      wordCount: 5,
      readingMinutes: 1,
    });
  });

  it('should round the reading time up to the next minute', () => {
    const words = (count: number) => Array(count).fill('word').join(' ');

    expect(getNoteReadingStats(words(200)).readingMinutes).toBe(1);
    expect(getNoteReadingStats(words(201)).readingMinutes).toBe(2);
    expect(getNoteReadingStats(words(1000)).readingMinutes).toBe(5);
  });
});
