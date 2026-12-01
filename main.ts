import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of TypeScript: the type system promises everything on
// paper, then type erasure deletes every promise before the code runs.
const ROAST =
  "TypeScript is JavaScript with a lawyer: the types promise everything in writing, then vanish the moment the code actually runs.";

// Gate: a single line of 1-160 characters, not only whitespace.
if (ROAST.length < 1 || ROAST.length > 160 || !ROAST.trim()) {
  throw new Error(`entry length ${ROAST.length} is outside 1..160`);
}
if (ROAST.includes("\n") || ROAST.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ROAST !== ROAST.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote ${ROAST.length} chars to /output/entry.txt`);
