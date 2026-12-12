// Publishes a single loading-screen tip about adult life for the entry file.
import fs from "node:fs";
import path from "node:path";

const tipSpec = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  wordCap: 25,
  characterCap: 160,
  tip: "Tip: Fold laundry the day you wash it, or the bedroom chair adopts it, names it, and starts charging it rent.",
};

function validate(candidate: string, wordCap: number, characterCap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("tip must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("tip must fit on one line");
  }
  if (trimmed.split(/\s+/).length > wordCap) {
    throw new Error(`tip exceeds ${wordCap} words`);
  }
  if ([...trimmed].length > characterCap) {
    throw new Error(`tip exceeds ${characterCap} characters`);
  }
  return trimmed;
}

function publishTip(): void {
  const text = validate(tipSpec.tip, tipSpec.wordCap, tipSpec.characterCap);
  fs.mkdirSync(path.dirname(tipSpec.destination), { recursive: true });
  fs.writeFileSync(tipSpec.destination, `${text}\n`, "utf8");
}

publishTip();
