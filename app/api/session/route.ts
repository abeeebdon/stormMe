import { NextResponse } from "next/server";
import { getViewer } from "@/features/auth/session-server";

export async function GET() {
  const viewer = await getViewer();

  return NextResponse.json({ viewer });
}
