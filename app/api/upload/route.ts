import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided in the request" },
        { status: 400 }
      );
    }

    // Generate a unique, sanitized filename
    const originalName = file.name || "image.png";
    const ext = path.extname(originalName).toLowerCase();
    const baseName = path.basename(originalName, ext);
    const sanitizedBase = baseName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-");
    const uniqueFilename = `${Date.now()}-${sanitizedBase}${ext}`;

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const isVideo = [".mp4", ".mov", ".webm", ".ogg"].includes(ext);
    const subFolder = isVideo ? "videos" : "images";
    const targetDir = path.join(process.cwd(), "public", subFolder);

    // Ensure directory exists
    await fs.mkdir(targetDir, { recursive: true });

    const filePath = path.join(targetDir, uniqueFilename);
    await fs.writeFile(filePath, fileBuffer);

    // Return the public relative URL
    const publicUrl = `/${subFolder}/${uniqueFilename}`;
    return NextResponse.json({ url: publicUrl });
  } catch (error: any) {
    console.error("Upload handler error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload file" },
      { status: 500 }
    );
  }
}
