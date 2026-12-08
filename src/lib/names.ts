/** "Prof. APOORVA K A" -> "Prof. Apoorva K A". Words with lowercase letters and 1-2 letter initials ("K", "SV", "CK") are kept. */
export function titleName(name: string): string {
  return name
    .split(/(\s+)/)
    .map((w) => {
      const letters = w.replace(/[^A-Za-z]/g, '');
      if (letters.length <= 2 || letters !== letters.toUpperCase()) return w;
      return w.charAt(0) + w.slice(1).toLowerCase();
    })
    .join('');
}
