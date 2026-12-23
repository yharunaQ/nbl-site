// Both the stage drawer and the song page present the same verses. Preserve
// sung lines (including repeats) and never change the production manuscript.
const cue =
  /^\s*\[(?:(?:intro|prologue|epilogue|outro|verse|(?:pre|post)(?:-chorus)?|(?:final |extended )?chorus|bridge|guitar solo|break)\b[^\]]*|[ABC]メロ|大?サビ|アウトロ)\]\s*$/i;

export function readingLyrics(source = '') {
  return source
    .split(/\r?\n/)
    .map((line) => (cue.test(line) ? '' : line))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
