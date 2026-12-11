// Fastest Longest-Line Counter in Node 22 (make.fun).
// Reads a text from stdin (up to 64 MiB) and writes one line to stdout:
// the length in bytes of the longest line, a single space, then how many
// lines have that length. Lines end at LF; a trailing LF closes the last
// line without starting a new empty one; empty input gives "0 0".
// Line length is counted in bytes (a CR before LF counts as a byte).
// Finds line ends with Buffer.indexOf (native memchr) and only tracks
// lengths, so the input is never split into strings.
let maxLen = 0;
let maxCount = 0;
let cur = 0; // bytes in the line currently being read
let sawAny = false;
let endsWithLF = false;

function finishLine(len: number): void {
  if (len > maxLen) {
    maxLen = len;
    maxCount = 1;
  } else if (len === maxLen) {
    maxCount++;
  }
}

process.stdin.on("data", (chunk: Buffer) => {
  sawAny = true;
  let pos = 0;
  let idx = chunk.indexOf(10, pos);
  while (idx !== -1) {
    finishLine(cur + (idx - pos));
    cur = 0;
    pos = idx + 1;
    endsWithLF = true;
    idx = chunk.indexOf(10, pos);
  }
  if (pos < chunk.length) {
    cur += chunk.length - pos;
    endsWithLF = false;
  }
});

process.stdin.on("end", () => {
  // A final line with no trailing LF still counts (unless input is empty).
  if (sawAny && !endsWithLF) finishLine(cur);
  process.stdout.write(maxLen + " " + maxCount + "\n");
});
