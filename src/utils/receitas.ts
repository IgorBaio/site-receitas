/** "1 porção", "4 porções" ou o rendimento em texto (ex: "1 litro"). */
export function formatPorcoes(porcoes: number | string): string {
  if (typeof porcoes === 'string') return porcoes;
  return `${porcoes} ${porcoes === 1 ? 'porção' : 'porções'}`;
}
