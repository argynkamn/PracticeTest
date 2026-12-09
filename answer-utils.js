export function norm(v){
  return String(v ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[\u00a0\u2007\u202f]/g, ' ')
    .replace(/[«»‘’'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}


// Returns a shuffled copy without mutating the original bank.
export function sampleWithoutReplacement(values, count, random = Math.random) {
  const pool = [...values];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const size = Math.max(0, Math.min(Math.floor(Number(count) || 0), pool.length));
  return pool.slice(0, size);
}
