import fs from "fs";
import path from "path";

export function getMessages() {
  const filePath = path.join(process.cwd(), "data/messages.json");
  const dir = path.dirname(filePath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }

  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}
