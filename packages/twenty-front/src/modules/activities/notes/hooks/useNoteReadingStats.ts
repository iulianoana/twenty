import { useMemo } from 'react';

import { type Note } from '@/activities/types/Note';
import {
  getNoteReadingStats,
  type NoteReadingStats,
} from '@/activities/notes/utils/getNoteReadingStats';
import { getRichTextFieldTextLines } from '@/object-record/record-field/ui/utils/getRichTextFieldTextLines';

export const useNoteReadingStats = (note: Note): NoteReadingStats => {
  const body = note.bodyV2;

  return useMemo(
    () => getNoteReadingStats(getRichTextFieldTextLines(body).join(' ')),
    [body],
  );
};
