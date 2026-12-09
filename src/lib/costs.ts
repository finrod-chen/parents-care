export function wholeNumber(value: string): number | null {
  const amount = Number(value);
  return value.trim() && Number.isSafeInteger(amount) && amount >= 0 ? amount : null;
}

export const HOME_RESPITE_PRICE = 770;
export const RESPITE_QUOTAS = { levels2to6: 32340, levels7to8: 48510 };

export function respiteBudget(level: number, copayPct: number, monthlyUnits: number) {
  const quota = level >= 7 ? RESPITE_QUOTAS.levels7to8 : RESPITE_QUOTAS.levels2to6;
  const unitsPerYear = Math.floor(quota / HOME_RESPITE_PRICE);
  const copayPerUnit = Math.floor(HOME_RESPITE_PRICE * copayPct / 100);
  return {
    quota,
    unitsPerYear,
    copayPerUnit,
    monthlyCopay: monthlyUnits * copayPerUnit,
    exceedsAnnualUnits: monthlyUnits * 12 > unitsPerYear,
  };
}
