import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const sources = walk("src").map((file) => [file, readFileSync(file, "utf8")]);
const workflow = readFileSync(".github/workflows/pages.yml", "utf8");

test("설문 서버 주소와 전송 코드가 없다", () => {
  const banned = [/VITE_ENDPOINT/, /onrender\.com/, /script\.google\.com/, /api\/responses/, /\bfetch\s*\(/, /XMLHttpRequest/, /sendBeacon/];
  for (const [file, text] of sources) {
    for (const pattern of banned) {
      assert.doesNotMatch(text, pattern, `${file}에 ${pattern} 있음`);
    }
  }
  assert.doesNotMatch(workflow, /VITE_ENDPOINT|onrender\.com/);
});

test("화면 글에 금지 문자가 없다", () => {
  const content = readFileSync("src/content.js", "utf8");
  assert.doesNotMatch(content, /[—–·•]/u);
  assert.doesNotMatch(content, /\p{Extended_Pictographic}/u);
  assert.doesNotMatch(content, /것[ ."',\])]/);
  assert.doesNotMatch(content, /합니다/);
});
