// Reduce a sum to a single digit (1-9).
const reduceToDigit = (num: number): number => {
  let value = num;
  while (value > 9) {
    const digits = value
      .toString()
      .split('')
      .map((digit) => Number(digit));
    value = digits.reduce((sum, digit) => sum + digit, 0);
  }
  return value === 0 ? 1 : value;
};

export const calculateLifePath = (dob: Date): number => {
  const year = dob.getFullYear().toString();
  const month = String(dob.getMonth() + 1).padStart(2, '0');
  const day = String(dob.getDate()).padStart(2, '0');
  const digits = `${year}${month}${day}`
    .split('')
    .map((digit) => Number(digit));
  const total = digits.reduce((sum, digit) => sum + digit, 0);
  return reduceToDigit(total);
};

export const parseDobString = (value: string): Date | null => {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)) {
    return null;
  }
  const [year, month, day] = value.split('-').map((part) => Number(part));
  const date = new Date(year, month - 1, day);
  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
};
