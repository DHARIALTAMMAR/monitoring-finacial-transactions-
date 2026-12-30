// Twelve digits in a row, in Western or Arabic numerals.
const CIVIL_ID = /[\d٠-٩]{12}/;
export const hasCivilId = (text: string) => CIVIL_ID.test(text);
