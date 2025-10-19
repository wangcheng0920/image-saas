import { NextRequest, NextResponse } from "next/server";

export function GET(req: NextRequest) {
  //   return new Response("hello world !!!");
  return NextResponse.json({ id: 1, name: "碎碎冰" });
}
