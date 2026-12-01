// Keeps the repo small: fails if a tracked file is too big, or if any video is committed.
// Video belongs on media.stoptherace.ai; originals belong on Drive.
const LIMITS: [RegExp, number][] = [
  [/^src\/assets\//, 500_000],
  [/^public\//, 300_000],
  [/^bun\.lock$/, Infinity],
  [/.*/, 1_000_000],
];
const VIDEO = /\.(mp4|mov|webm|m4v|avi|mkv)$/i;

const files = (await Bun.$`git ls-files -z`.text()).split('\0').filter(Boolean);
const problems: string[] = [];
for (const f of files) {
  if (VIDEO.test(f)) { problems.push(`${f}: video files go on media.stoptherace.ai, not in git`); continue; }
  const size = Bun.file(f).size;
  const limit = LIMITS.find(([re]) => re.test(f))![1];
  if (size > limit) problems.push(`${f}: ${(size / 1000).toFixed(0)} KB (limit ${(limit / 1000).toFixed(0)} KB)`);
}
if (problems.length) {
  console.error(`Media check failed:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Media check passed: ${files.length} files.`);
