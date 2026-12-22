// 非掲載を開始する時刻。日付の境界は日本時間で指定する。
const unpublishAt = new Map([
  ['motsuyaki-takahashi', Date.parse('2026-12-27T00:00:00+09:00')],
]);

export function isSpotPublished(slug: string, now: Date = new Date()): boolean {
  const cutoff = unpublishAt.get(slug);
  return cutoff === undefined || now.getTime() < cutoff;
}
