import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const names = [
  "RouteWitness", "ReproDeck", "ReproShot", "ForgeBridge", "SpecWatt",
  "niri-pip", "niri-zones", "niri-workbench", "specwatt-experience",
  "smart-support-hub", "smart-security-desk", "dordoi-cinema",
  "iot-smart-greenhouse-cs224-2026", "smart-campus-ai-cs224-2026",
  "student-portfolio",
];
const prefix = "https://github.com/t1ktakdev/";

for (const [source, alternate] of [
  ["README.md", "README.ru.md"],
  ["README.ru.md", "README.md"],
]) {
  const text = readFileSync(new URL("../" + source, import.meta.url), "utf8");
  const links = Array.from(text.matchAll(/\]\(([^)]+)\)/g), (match) => match[1]);
  test(source + " links to the other language and every project exactly once", () => {
    const expected = [alternate, ...names.map((name) => prefix + name)];
    assert.deepEqual([...links].sort(), expected.sort());
  });
  test(source + " has one heading and no external image dependencies", () => {
    assert.equal(text.match(/^# t1ktakdev$/gm)?.length, 1);
    assert.doesNotMatch(text, /!\[|<img\b/i);
  });
}
