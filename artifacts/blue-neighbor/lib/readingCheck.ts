/**
 * Offline comparisons to the AHA/CDC references in the health guide.
 * These are not diagnoses or personalized treatment targets. No persistence,
 * network, telemetry, AI, medication advice or emergency dispatch occurs here.
 */
export type ReadingTopic = 'pressure' | 'sugar';
export type ReadingBand = 'in-range' | 'low' | 'elevated' | 'high' | 'very-high' | 'urgent-low' | 'emergency';
export type ReadingDetail =
  | 'bp-normal' | 'bp-low' | 'bp-elevated' | 'bp-stage1' | 'bp-stage2' | 'bp-very-high'
  | 'glucose-in-range' | 'glucose-below-reference' | 'glucose-low' | 'glucose-severe-low' | 'glucose-high'
  | 'glucose-very-high' | 'warning-symptoms';
export type ReadingError = 'required' | 'number' | 'order' | 'unit' | 'timing';
export type ReadingCheck =
  | { ok: false; error: ReadingError }
  | { ok: true; band: ReadingBand; detail: ReadingDetail; showPraise: boolean; lowComponent: boolean; valueMgDl?: number };

function result(
  band: ReadingBand, detail: ReadingDetail, lowComponent = false, valueMgDl?: number,
): ReadingCheck {
  return { ok: true, band, detail, showPraise: band === 'in-range', lowComponent, ...(valueMgDl === undefined ? {} : { valueMgDl }) };
}

function positiveNumber(raw: string, integer: boolean): number | null {
  const input = raw.trim().normalize('NFKC');
  // No thousands separators, exponent notation or partially parsed input.
  // Accept up to two decimal places, with either decimal point or comma.
  const valid = integer ? /^\d+$/ : /^(?:\d+(?:[.,]\d{1,2})?|[.,]\d{1,2})$/;
  if (!valid.test(input)) return null;
  const value = Number(input.replace(',', '.'));
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function checkBloodPressure(input: {
  systolic: string; diastolic: string; warningSymptoms: boolean;
}): ReadingCheck {
  // Urgent symptoms override numbers and missing inputs. Never delay help
  // because a person cannot measure or because a reading looks reassuring.
  if (input.warningSymptoms) return result('emergency', 'warning-symptoms');
  if (!input.systolic.trim() || !input.diastolic.trim()) return { ok: false, error: 'required' };
  const top = positiveNumber(input.systolic, true);
  const bottom = positiveNumber(input.diastolic, true);
  if (top === null || bottom === null) return { ok: false, error: 'number' };
  if (top <= bottom) return { ok: false, error: 'order' };
  const lowComponent = top < 90 || bottom < 60;
  if (top > 180 || bottom > 120) return result('very-high', 'bp-very-high', lowComponent);
  // A low bottom number must not hide a high top number (or vice versa).
  if (top >= 140 || bottom >= 90) return result('high', 'bp-stage2', lowComponent);
  if (top >= 130 || bottom >= 80) return result('high', 'bp-stage1', lowComponent);
  if (lowComponent) return result('low', 'bp-low', true);
  if (top >= 120) return result('elevated', 'bp-elevated');
  return result('in-range', 'bp-normal');
}

export function checkBloodSugar(input: {
  value: string; unit: 'mg/dL' | 'mmol/L' | null;
  timing: 'before' | 'after' | null; warningSymptoms: boolean;
}): ReadingCheck {
  if (input.warningSymptoms) return result('emergency', 'warning-symptoms');
  if (!input.value.trim()) return { ok: false, error: 'required' };
  const value = positiveNumber(input.value, false);
  if (value === null) return { ok: false, error: 'number' };
  if (input.unit !== 'mg/dL' && input.unit !== 'mmol/L') return { ok: false, error: 'unit' };
  // Compare native-unit cutoffs directly: don't round a converted reading over
  // a clinical boundary. mmol/L cutoffs match the rounded references shown.
  const t = input.unit === 'mg/dL'
    ? { severe: 54, low: 70, beforeLow: 80, beforeHigh: 130, afterHigh: 180, urgentHigh: 300 }
    : { severe: 3.0, low: 3.9, beforeLow: 4.4, beforeHigh: 7.2, afterHigh: 10.0, urgentHigh: 16.7 };
  const mg = input.unit === 'mg/dL' ? value : value * 18;
  // A missing meal context must never conceal an urgent low or high result.
  if (value < t.severe) return result('urgent-low', 'glucose-severe-low', false, mg);
  if (value < t.low) return result('low', 'glucose-low', false, mg);
  if (value >= t.urgentHigh) return result('very-high', 'glucose-very-high', false, mg);
  if (input.timing !== 'before' && input.timing !== 'after') return { ok: false, error: 'timing' };
  if (input.timing === 'before') {
    if (value < t.beforeLow) return result('low', 'glucose-below-reference', false, mg);
    if (value > t.beforeHigh) return result('high', 'glucose-high', false, mg);
  } else if (value >= t.afterHigh) {
    return result('high', 'glucose-high', false, mg);
  }
  return result('in-range', 'glucose-in-range', false, mg);
}
