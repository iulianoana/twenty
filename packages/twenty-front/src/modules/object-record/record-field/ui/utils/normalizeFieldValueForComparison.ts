import { isObject, isString } from '@sniptt/guards';

// Edits that only add or remove surrounding spaces are not real changes.
export const normalizeFieldValueForComparison = (value: unknown): unknown => {
  if (isString(value)) {
    return value.trim();
  }

  if (isObject(value) && !Array.isArray(value)) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(
          ([subFieldName, subFieldValue]) =>
            subFieldName !== '__typename' && isString(subFieldValue),
        )
        .map(([subFieldName, subFieldValue]) => [
          subFieldName,
          (subFieldValue as string).trim(),
        ]),
    );
  }

  return value;
};
