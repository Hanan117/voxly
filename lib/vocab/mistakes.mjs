// Ambil percobaan salah terbaru per kata dari daftar attempts (urut terbaru dulu).
export function latestWrongByItem(attempts) {
  const map = new Map();
  for (const attempt of attempts) {
    if (attempt.score?.correct) continue;
    if (!map.has(attempt.item_id)) map.set(attempt.item_id, attempt);
  }
  return map;
}
