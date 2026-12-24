import fs from "node:fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const answer = text ? lines.map((line) => [...line].reverse().join("")).join("\n") + "\n" : "";
fs.writeFileSync("/output/" + file.replace(/\.in$/, ".out"), answer);
