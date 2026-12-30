import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Customer artwork and tech packs go to the private "inquiries" bucket.
// The browser asks this route for a one-time signed upload URL and then sends
// the file straight to Supabase Storage, so large files never pass through a
// Vercel function (which caps request bodies at about 4.5 MB).

const BUCKET = "inquiries";
const MAX_BYTES = 50 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([
  "pdf", "png", "jpg", "jpeg", "webp", "gif", "svg", "ai", "eps", "psd",
  "zip", "rar", "7z", "doc", "docx", "xls", "xlsx", "csv", "txt", "tif", "tiff", "heic",
]);

function safeName(name: string): string {
  const dot = name.lastIndexOf(".");
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
  const base = (dot > 0 ? name.slice(0, dot) : name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "file";
  return ext ? `${base}.${ext}` : base;
}

export async function POST(req: NextRequest) {
  try {
    if (!isSupabaseConfigured || !supabaseAdmin) {
      return NextResponse.json({ success: false, error: "File storage is not configured." }, { status: 503 });
    }

    const body = await req.json().catch(() => ({}));
    const fileName = typeof body.fileName === "string" ? body.fileName : "";
    const size = Number(body.size) || 0;

    const ext = fileName.includes(".") ? fileName.split(".").pop()!.toLowerCase() : "";
    if (!fileName || !ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { success: false, error: `"${fileName || "This file"}" is not a supported file type.` },
        { status: 400 }
      );
    }
    if (size > MAX_BYTES) {
      return NextResponse.json(
        { success: false, error: `"${fileName}" is larger than 50 MB. Please share it with a cloud link instead.` },
        { status: 400 }
      );
    }

    const day = new Date().toISOString().slice(0, 10);
    const rand = Math.random().toString(36).slice(2, 10);
    const path = `${day}/${Date.now()}-${rand}-${safeName(fileName)}`;

    const { data, error } = await supabaseAdmin.storage.from(BUCKET).createSignedUploadUrl(path);
    if (error || !data) {
      console.error("[api/inquiries/upload] signed upload url error:", error);
      return NextResponse.json({ success: false, error: "Could not prepare the upload. Please try again." }, { status: 500 });
    }

    return NextResponse.json({ success: true, path: data.path, token: data.token, signedUrl: data.signedUrl });
  } catch (err: unknown) {
    console.error("[api/inquiries/upload] error:", err);
    return NextResponse.json({ success: false, error: "Upload failed. Please try again." }, { status: 500 });
  }
}
