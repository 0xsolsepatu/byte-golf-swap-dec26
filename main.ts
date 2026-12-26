import fs from "fs";
const [file] = fs.readdirSync("/input");
const input = fs.readFileSync("/input/" + file, "utf8");
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", input.replace(/([^\n])([^\n])/gu, "$2$1"));
