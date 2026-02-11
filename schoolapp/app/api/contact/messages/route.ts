import { NextResponse } from "next/server";
import { getMessages } from "../../../lib/messages";

import fs from "fs";
import path from "path";

export async function GET() {
  const dirPath = path.join(process.cwd(), "data");
  const filePath = path.join(dirPath, "messages.json");

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }

  const messages = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  console.log("Total messages:", messages.length);
  return NextResponse.json(messages);
}
