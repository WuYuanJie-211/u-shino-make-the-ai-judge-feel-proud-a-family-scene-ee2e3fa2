import * as fs from "fs";

const OUT = "/output/entry.txt";

const LINE =
  'Dad burned the Thanksgiving turkey black at 6 p.m., so Mom served it anyway — and my little brother whispered, "Best one yet, Dad. It tastes like camping."';

// Gate: one or two lines, no more than 280 characters.
if (LINE.length > 280 || LINE.split("\n").length > 2) {
  throw new Error("entry exceeds the gate: " + LINE.length + " chars");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, LINE + "\n", "utf8");
fs.chmodSync(OUT, 0o644);
