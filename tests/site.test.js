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
const viewFiles = ["src/pages.jsx", "src/App.jsx"];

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
  for (const f of viewFiles) {
    const text = readFileSync(f, "utf8");
    assert.doesNotMatch(text, /[—–·•]/u, f);
    assert.doesNotMatch(text, /\p{Extended_Pictographic}/u, f);
    assert.doesNotMatch(text, /것[ ."',\])<]/, f);
    assert.doesNotMatch(text, /합니다/, f);
  }
});

test("화면 글에 쉼표가 없다 (숫자 안 쉼표만 허용)", () => {
  for (const f of viewFiles) {
    const text = readFileSync(f, "utf8");
    const segments = text.match(/"[^"\n]*[가-힣][^"\n]*"|>[^<>{}\n]*[가-힣][^<>{}\n]*<|'[^'\n]*[가-힣][^'\n]*'/g) || [];
    const bad = segments.filter((s) => /(?<!\d),|,(?!\d)/.test(s));
    assert.deepEqual(bad, [], f);
  }
});
