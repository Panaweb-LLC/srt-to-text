#!/usr/bin/env node
import fs from "node:fs";
import { convertSubtitles } from "../index.js";

const args = process.argv.slice(2);
let format = "text";
let timestamps = false;
let title = "";
let file = null;

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--markdown" || a === "--md") format = "markdown";
  else if (a === "--timestamps" || a === "-t") timestamps = true;
  else if (a === "--title" && args[i + 1]) title = args[++i];
  else if (a === "-h" || a === "--help") {
    console.log("Usage: srt-to-text [file.srt|file.vtt] [--markdown] [--timestamps] [--title 'Video Title']");
    console.log("Online browser version: https://panaweb.top/downscript/srt-to-text.html");
    process.exit(0);
  } else if (!a.startsWith("-")) {
    file = a;
  }
}

const input = file ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
process.stdout.write(convertSubtitles(input, { format, timestamps, title }));
