import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const data = await req.json();

  const dirPath = path.join(process.cwd(), "data");
  const filePath = path.join(dirPath, "messages.json");

  // Ensure folder exists
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  // Ensure file exists
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }

  const messages = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  messages.push({
    message: data.message,
    date: new Date().toISOString(),
  });

  fs.writeFileSync(filePath, JSON.stringify(messages, null, 2));

  return NextResponse.json({ success: true });
}
