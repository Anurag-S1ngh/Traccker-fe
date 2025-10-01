export function convertToIST(date: Date) {
  const utcDate = new Date(date);
  const dateIST = new Date(utcDate.getTime() + 5.5 * 60 * 60 * 1000);

  return dateIST;
}
