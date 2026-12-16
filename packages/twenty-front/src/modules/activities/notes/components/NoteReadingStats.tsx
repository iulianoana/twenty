import { styled } from '@linaria/react';
import { t } from '@lingui/core/macro';

import { type NoteReadingStats as NoteReadingStatsValue } from '@/activities/notes/utils/getNoteReadingStats';
import { IconBook } from 'twenty-ui/icon';
import { themeCssVariables } from 'twenty-ui/theme';

const StyledReadingStats = styled.div`
  align-items: center;
  color: ${themeCssVariables.font.color.tertiary};
  display: flex;
  font-size: ${themeCssVariables.font.size.sm};
  gap: ${themeCssVariables.spacing[1]};
`;

export const NoteReadingStats = ({
  wordCount,
  readingMinutes,
  characterCount,
}: NoteReadingStatsValue & { characterCount: number }) => {
  if (wordCount === 0) {
    return null;
  }

  const label =
    wordCount === 1
      ? t`1 word · ${readingMinutes} min read`
      : t`${wordCount} words · ${readingMinutes} min read`;

  return (
    <StyledReadingStats aria-label={label} title={t`${characterCount} characters`}>
      <IconBook size={14} />
      {label}
    </StyledReadingStats>
  );
};
