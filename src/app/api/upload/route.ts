import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAuthenticated } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files are allowed" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (buffer.length > 4 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image must be smaller than 4 MB" },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "png";
    const safeName = `cms-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}.${ext}`;

    // 1. Try Vercel Blob if BLOB_READ_WRITE_TOKEN is configured
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
    if (blobToken) {
      const uploadRes = await fetch(
        `https://blob.vercel-storage.com/${safeName}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${blobToken}`,
            "x-content-type": file.type,
            "x-api-version": "7",
          },
          body: buffer,
        }
      );
      if (uploadRes.ok) {
        const blobData = (await uploadRes.json()) as { url: string };
        return NextResponse.json({ url: blobData.url, storage: "vercel-blob" });
      }
    }

    // 2. Try local filesystem (public/uploads)
    try {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, safeName), buffer);
      return NextResponse.json({
        url: `/uploads/${safeName}`,
        storage: "local",
      });
    } catch {
      // 3. Fallback to data URL when on read-only Vercel FS without Blob
      if (buffer.length <= 1.2 * 1024 * 1024) {
        const base64 = buffer.toString("base64");
        return NextResponse.json({
          url: `data:${file.type};base64,${base64}`,
          storage: "data-url",
        });
      }
      return NextResponse.json(
        {
          error:
            "On Vercel without BLOB_READ_WRITE_TOKEN, uploaded images must be under 1.2 MB or use an external image URL.",
        },
        { status: 413 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}
