import { NextResponse } from "next/server";
import { kvGet } from "@/lib/kv";

export async function GET() {
  const today = new Date().toISOString().split("T")[0];
  const key = `daily:${today}`;

  const data = await kvGet(key);

  if (!data) {
    return NextResponse.json({ ready: false });
  }

  return NextResponse.json({ ready: true, data });
}
