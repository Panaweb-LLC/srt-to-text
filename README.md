# srt-to-text

Zero-dependency **SRT** and **WebVTT (`.vtt`)** subtitle converter for Node.js. Converts subtitle files into clean plain-text paragraphs, timestamped transcripts, or Markdown notes — stripping HTML/ASS formatting tags and deduplicating overlapping auto-captions.

> **Prefer a browser tool with no install?** Try our free client-side web converter at **[panaweb.top/downscript/srt-to-text.html](https://panaweb.top/downscript/srt-to-text.html)** — runs 100% locally in your browser.

## Features

- Parses both **SubRip (`.srt`)** and **WebVTT (`.vtt`)** subtitle files
- Strips inline HTML tags (`<i>`, `<b>`, `<c>`) and ASS/SSA tags (`{\an8}`), and decodes HTML entities
- Deduplicates consecutive identical lines common in YouTube auto-generated captions
- Outputs clean grouped paragraphs, `[m:ss]` timestamped lines, or Markdown (`--markdown`)
- Zero dependencies (pure Node.js ESM, Node 18+)

## Usage

### CLI

```bash
# Plain text paragraphs
node bin/cli.js captions.srt > transcript.txt

# Timestamped lines
node bin/cli.js captions.vtt --timestamps > notes.txt

# Timestamped Markdown with title
node bin/cli.js captions.srt --markdown --timestamps --title "Lecture 1" > lecture-1.md

# Pipe from stdin
cat captions.srt | node bin/cli.js --timestamps
```

### JavaScript / ESM

```js
import { parseSubtitles, convertSubtitles } from "./index.js";

const text = convertSubtitles(srtContent, {
  format: "markdown",
  timestamps: true,
  title: "My Video",
});
```

## Browser Extension (Downscript)

Need to grab YouTube transcripts, SRT/VTT subtitles, **search & export YouTube comments (TXT, Markdown, CSV, JSON)**, or download permitted HLS/MP4 web videos directly from your browser?

Check out **[Downscript by Panaweb](https://panaweb.top/downscript/)** — available for:
- [Chrome Web Store](https://chromewebstore.google.com/detail/video-downscript/nfkapnjecclgmnegpkpjinopdpdimneh)
- [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/kophclgglbfnnkpmbjiaimcogjakbeii)
- [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/video-downscript/)
- [Safari on Mac (App Store)](https://apps.apple.com/us/app/video-downscript-for-safari/id6834281105)

Related guides on [Panaweb Blog](https://panaweb.top/blog/):
- [How to Copy or Download YouTube Transcripts & SRT Subtitles](https://panaweb.top/blog/download-youtube-transcript-srt-subtitles.html)
- [How to Search and Export YouTube Comments to CSV, Excel, JSON or Markdown](https://panaweb.top/blog/search-export-youtube-comments-csv-json-markdown.html)

## License

MIT © [Panaweb LLC](https://panaweb.top/)
