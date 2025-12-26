export function formatDollar(dollar: number) {
  const formatted = Math.round(dollar / 1000);
  return formatted;
}

export function formatIndustries(industries: string[]) {
  const formatted = industries.map((i, index, array) =>
    index === array.length - 1 ? i : `${i} &`
  );
  return formatted;
}
