import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Viewer } from "./role";
import { SESSION_COOKIE, verifySessionToken } from "./session";

export type { Viewer };

export async function getViewer(): Promise<Viewer | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = verifySessionToken(token);

  if (!session) {
    return null;
  }

  return { email: session.email, role: session.role };
}

export async function requireViewer(): Promise<Viewer> {
  const viewer = await getViewer();

  if (!viewer) {
    redirect("/login");
  }

  return viewer;
}
