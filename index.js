/**
 * Parse SRT or WebVTT subtitles into cues and convert to plain text,
 * timestamped notes, or Markdown.
 */

const TIME_RE = /^(?:(\d{1,2}):)?(\d{2}):(\d{2})[.,](\d{3})\s*-->\s*(?:(\d{1,2}):)?(\d{2}):(\d{2})[.,](\d{3})/;

function cleanText(line) {
  return line
    .replace(/<[^>]+>/g, "")
    .replace(/\{\\[^}]+\}/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

export function parseSubtitles(input) {
  const normalized = String(input || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const blocks = normalized.split(/\n{2,}/);
  const cues = [];

  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (/^(WEBVTT|NOTE|STYLE|REGION)\b/i.test(lines[0])) continue;

    let timeIdx = -1;
    for (let i = 0; i < Math.min(lines.length, 2); i++) {
      if (TIME_RE.test(lines[i])) {
        timeIdx = i;
        break;
      }
    }
    if (timeIdx === -1) continue;

    const m = lines[timeIdx].match(TIME_RE);
    const h = Number(m[1] || 0);
    const min = Number(m[2]);
    const sec = Number(m[3]);
    const startSec = h * 3600 + min * 60 + sec;
    const timestamp = h > 0
      ? `${h}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
      : `${min}:${String(sec).padStart(2, "0")}`;

    const text = lines.slice(timeIdx + 1).map(cleanText).filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    if (!text) continue;

    // Deduplicate overlapping YouTube rolling captions
    if (cues.length && cues[cues.length - 1].text === text) continue;
    cues.push({ startSec, timestamp, text });
  }
  return cues;
}

export function convertSubtitles(input, options = {}) {
  const { format = "text", timestamps = false, title = "", url = "" } = options;
  const cues = parseSubtitles(input);

  if (format === "markdown" || format === "md") {
    const header = [];
    if (title) header.push(`# ${title}`);
    if (url) header.push(`Source: ${url}`);
    const body = cues.map((c) => (timestamps ? `- **[${c.timestamp}]** ${c.text}` : c.text));
    return [...header, ...(header.length ? [""] : []), ...(timestamps ? body : [body.join("\n\n")])].join("\n").trim() + "\n";
  }

  if (timestamps) {
    return cues.map((c) => `[${c.timestamp}] ${c.text}`).join("\n") + (cues.length ? "\n" : "");
  }

  // Plain paragraphs grouped every ~45 seconds for readability
  const paras = [];
  let cur = [];
  let bucket = 0;
  for (const cue of cues) {
    if (cur.length && cue.startSec - bucket >= 45) {
      paras.push(cur.join(" "));
      cur = [];
      bucket = cue.startSec;
    }
    if (!cur.length) bucket = cue.startSec;
    cur.push(cue.text);
  }
  if (cur.length) paras.push(cur.join(" "));
  return paras.join("\n\n") + (paras.length ? "\n" : "");
}
