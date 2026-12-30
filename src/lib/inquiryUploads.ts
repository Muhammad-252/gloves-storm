"use client";

import { supabase } from "@/lib/supabase/client";

export interface UploadedInquiryFile {
  id: string;
  name: string;
  size: string;
  status: "uploading" | "done" | "error";
  path?: string;
  error?: string;
}

export const formatFileSize = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

/**
 * Uploads one customer file (artwork, logo, tech pack) to the private
 * "inquiries" storage bucket and returns its storage path.
 */
export async function uploadInquiryFile(file: File): Promise<string> {
  const res = await fetch("/api/inquiries/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fileName: file.name, size: file.size, contentType: file.type }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.error || "Upload failed. Please try again.");
  }
  if (!supabase) throw new Error("File storage is not configured.");

  const { error } = await supabase.storage
    .from("inquiries")
    .uploadToSignedUrl(data.path, data.token, file, {
      contentType: file.type || "application/octet-stream",
    });
  if (error) {
    throw new Error(`Upload of "${file.name}" failed. Please try again or share a cloud link.`);
  }
  return data.path as string;
}
