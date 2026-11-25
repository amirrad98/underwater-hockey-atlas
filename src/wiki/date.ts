const formatter = new Intl.DateTimeFormat('en-CA', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
export function readingDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatter.format(new Date(value+'T00:00:00Z')) : value;
}
