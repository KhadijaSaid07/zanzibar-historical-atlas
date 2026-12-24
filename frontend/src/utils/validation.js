/**
 * Shared input validation helpers.
 */

export function hasNumbers(value = '') {
  return /\d/.test(value);
}

export function stripNumbers(value = '') {
  return value.replace(/\d+/g, '');
}

export function isValidPersonName(value = '') {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !hasNumbers(trimmed);
}
