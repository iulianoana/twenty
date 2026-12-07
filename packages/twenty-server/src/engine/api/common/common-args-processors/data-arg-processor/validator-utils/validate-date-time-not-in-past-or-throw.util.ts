import { msg } from '@lingui/core/macro';
import { isNull, isString } from '@sniptt/guards';

import {
  CommonQueryRunnerException,
  CommonQueryRunnerExceptionCode,
} from 'src/engine/api/common/common-query-runners/errors/common-query-runner.exception';

const startOfTodayUtc = () => {
  const now = new Date();

  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
};

export const validateDateTimeNotInPastOrThrow = (
  value: unknown,
  fieldName: string,
): unknown => {
  if (isNull(value) || !isString(value)) {
    return value;
  }

  if (Date.parse(value) < startOfTodayUtc()) {
    throw new CommonQueryRunnerException(
      `Date "${value}" for field "${fieldName}" is in the past`,
      CommonQueryRunnerExceptionCode.INVALID_ARGS_DATA,
      { userFriendlyMessage: msg`A due date can't be in the past.` },
    );
  }

  return value;
};
