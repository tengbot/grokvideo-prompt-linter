#!/usr/bin/env node
const prompt = process.argv.slice(2).join(" ").trim();
if (!prompt) { console.error("Usage: lint.mjs <prompt>"); process.exit(1); }
console.log(JSON.stringify({ chars: prompt.length, words: prompt.split(/\s+/).length, ok: prompt.length >= 12 && prompt.length <= 500 }));
