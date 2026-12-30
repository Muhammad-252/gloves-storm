import { NextRequest, NextResponse } from "next/server";
import { deleteDbInquiry, getDbInquiries, saveDbInquiry, updateDbInquiryStatus } from "@/lib/data/fileDb";
import { sendInquiryNotificationEmail } from "@/lib/email/sendInquiryEmail";
import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

const FIVE_YEARS_SECONDS = 5 * 365 * 24 * 60 * 60;

async function signInquiryFile(path: string): Promise<string | null> {
  if (!supabaseAdmin) return null;
  try {
    const { data, error } = await supabaseAdmin.storage
      .from("inquiries")
      .createSignedUrl(path, FIVE_YEARS_SECONDS);
    if (error || !data?.signedUrl) {
      console.error("[api/inquiries] could not sign file", path, error);
      return null;
    }
    return data.signedUrl;
  } catch (err) {
    console.error("[api/inquiries] could not sign file", path, err);
    return null;
  }
}

export async function GET() {
  try {
    const inquiries = await getDbInquiries();
    return NextResponse.json({ success: true, inquiries });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error?.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.action === "updateStatus" && body.id) {
      const ok = await updateDbInquiryStatus(body.id, body.status, body.internalNotes);
      try {
        revalidatePath("/admin/inquiries");
      } catch {}
      return NextResponse.json({ success: ok });
    }

    const inquiryData = body.inquiry || body;
    if (!inquiryData.name || !inquiryData.email) {
      return NextResponse.json({ success: false, error: "Name and email are required" }, { status: 400 });
    }

    // Files uploaded to the private "inquiries" bucket arrive as storage paths.
    // Turn them into long-lived signed links so the email and admin panel can open them.
    const attachments: Array<{ name?: string; path?: string }> = Array.isArray(body.attachments)
      ? body.attachments
      : [];
    if (attachments.length > 0) {
      const links: string[] = [];
      for (const att of attachments.slice(0, 20)) {
        if (!att?.path || typeof att.path !== "string" || att.path.includes("..")) continue;
        const url = await signInquiryFile(att.path);
        if (url) links.push(url);
        else if (att.name) links.push(att.name);
      }
      inquiryData.reference_files = links;
    }

    // 1. Save to Database
    let saved;
    try {
      saved = await saveDbInquiry(inquiryData);
    } catch (dbErr: any) {
      console.error("[api/inquiries] Database save warning:", dbErr?.message || dbErr);
      // Fallback object so email dispatch and user experience still succeed
      saved = {
        id: `local-${Date.now()}`,
        status: "New",
        created_at: new Date().toISOString(),
        ...inquiryData,
      };
    }

    // 2. Dispatch email to glovesstorm@gmail.com
    let emailResult = { success: false };
    try {
      emailResult = await sendInquiryNotificationEmail(saved);
    } catch (emailErr: any) {
      console.error("[api/inquiries] Email dispatch warning:", emailErr?.message || emailErr);
    }

    try {
      revalidatePath("/admin/inquiries");
    } catch {}

    return NextResponse.json({
      success: true,
      inquiry: saved,
      emailSent: emailResult.success,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error?.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Inquiry id is required" }, { status: 400 });
    }
    await deleteDbInquiry(id);
    try {
      revalidatePath("/admin/inquiries");
    } catch {}
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error?.message }, { status: 500 });
  }
}
