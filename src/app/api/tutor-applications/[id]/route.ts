import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { TutorApplication } from "@/lib/cms-types";
import { getTutorApplications, saveTutorApplications } from "@/lib/storage";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as { status?: TutorApplication["status"] };

  const list = await getTutorApplications();
  const idx = list.findIndex((item) => item.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (body.status) {
    list[idx] = { ...list[idx], status: body.status };
  }
  await saveTutorApplications(list);
  return NextResponse.json({ ok: true, application: list[idx] });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const list = await getTutorApplications();
  await saveTutorApplications(list.filter((item) => item.id !== id));
  return NextResponse.json({ ok: true });
}
