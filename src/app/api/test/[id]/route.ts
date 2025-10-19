import { NextRequest, NextResponse } from "next/server";
import * as z from "zod";

const User = z.object({
  name: z.string().max(10),
  email: z.email(),
});

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  console.log("----->");

  const query = req.nextUrl.searchParams;
  const name = query.get("name");
  const email = query.get("email");

  try {
    const result = User.parse({ name, email });
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const { id } = await params;
  return NextResponse.json({ id, name: "碎碎冰" });
}
