import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const isAllowed =
      file.type === "application/pdf" || file.type.startsWith("image/");
    if (!isAllowed) {
      return NextResponse.json(
        { error: "Only PDF or image files are supported" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (buffer.length > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "CV/Resume must be 10 MB or smaller" },
        { status: 400 }
      );
    }

    const ext =
      file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "pdf";
    const safeName = `cv-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}.${ext}`;

    // 1. Vercel Blob if configured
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
        return NextResponse.json({
          url: blobData.url,
          fileName: file.name,
          storage: "vercel-blob",
        });
      }
    }

    // 2. Local filesystem (public/uploads/resumes)
    try {
      const dir = path.join(process.cwd(), "public", "uploads", "resumes");
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(path.join(dir, safeName), buffer);
      return NextResponse.json({
        url: `/uploads/resumes/${safeName}`,
        fileName: file.name,
        storage: "local",
      });
    } catch {
      // 3. Fallback data URL on read-only FS without Blob
      if (buffer.length <= 2 * 1024 * 1024) {
        const base64 = buffer.toString("base64");
        return NextResponse.json({
          url: `data:${file.type};base64,${base64}`,
          fileName: file.name,
          storage: "data-url",
        });
      }
      return NextResponse.json(
        {
          error:
            "File upload on Vercel without BLOB_READ_WRITE_TOKEN is limited to 2 MB.",
        },
        { status: 413 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to upload CV/Resume" },
      { status: 500 }
    );
  }
}
