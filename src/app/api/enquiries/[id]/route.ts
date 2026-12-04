import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { DemoEnquiry } from "@/lib/cms-types";
import { getEnquiries, saveEnquiries } from "@/lib/storage";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await req.json()) as {
    status?: DemoEnquiry["status"];
    notes?: string;
  };

  const list = await getEnquiries();
  const idx = list.findIndex((item) => item.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  list[idx] = {
    ...list[idx],
    ...(body.status ? { status: body.status } : {}),
    ...(typeof body.notes === "string" ? { notes: body.notes } : {}),
  };

  await saveEnquiries(list);
  return NextResponse.json({ ok: true, enquiry: list[idx] });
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
  const list = await getEnquiries();
  const filtered = list.filter((item) => item.id !== id);
  await saveEnquiries(filtered);
  return NextResponse.json({ ok: true });
}
