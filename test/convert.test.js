import test from "node:test";
import assert from "node:assert/strict";
import { parseSubtitles, convertSubtitles } from "../index.js";

const SAMPLE_SRT = `1
00:00:01,000 --> 00:00:04,200
<i>Hello</i> world &amp; welcome!

2
00:00:04,500 --> 00:00:08,000
Second cue line.
`;

const SAMPLE_VTT = `WEBVTT

00:01:05.000 --> 00:01:09.000
First VTT cue.

00:01:09.000 --> 00:01:12.000
First VTT cue.

01:02:03.500 --> 01:02:06.000
One hour in.
`;

test("parses SRT and strips HTML tags/entities", () => {
  const cues = parseSubtitles(SAMPLE_SRT);
  assert.equal(cues.length, 2);
  assert.equal(cues[0].timestamp, "0:01");
  assert.equal(cues[0].text, "Hello world & welcome!");
});

test("parses WebVTT, deduplicates rolling lines, formats hours", () => {
  const cues = parseSubtitles(SAMPLE_VTT);
  assert.equal(cues.length, 2);
  assert.equal(cues[0].timestamp, "1:05");
  assert.equal(cues[1].timestamp, "1:02:03");
});

test("converts to timestamped Markdown with heading", () => {
  const md = convertSubtitles(SAMPLE_SRT, { format: "markdown", timestamps: true, title: "Demo" });
  assert.match(md, /^# Demo\n\n- \*\*\[0:01\]\*\* Hello world & welcome!/);
});
