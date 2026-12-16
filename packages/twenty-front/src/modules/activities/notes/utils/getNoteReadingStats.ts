import { NOTE_READING_WORDS_PER_MINUTE } from '@/activities/notes/constants/NoteReadingWordsPerMinute';

export type NoteReadingStats = {
  wordCount: number;
  readingMinutes: number;
};

// A word is a run of non-space characters with at least one letter or digit,
// so stray punctuation, bullets and emoji-only tokens don't count as words.
const WORD_PATTERN = /[\p{L}\p{N}]/u;

export const getNoteReadingStats = (text: string): NoteReadingStats => {
  const wordCount = text
    .split(/\s+/)
    .filter((token) => WORD_PATTERN.test(token)).length;

  if (wordCount === 0) {
    return { wordCount: 0, readingMinutes: 0 };
  }

  return {
    wordCount,
    readingMinutes: Math.max(
      1,
      Math.ceil(wordCount / NOTE_READING_WORDS_PER_MINUTE),
    ),
  };
};
