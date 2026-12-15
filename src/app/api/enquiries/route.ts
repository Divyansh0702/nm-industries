import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

type EnquiryRequest = {
  customerName?: string;
  customerEmail?: string;
  phoneNumber?: string;
  productName?: string;
  subject?: string;
  message?: string;
  companyName?: string;
  category?: string;
  website?: string;
  submittedAt?: number;
  submissionId?: string;
};

const recentSubmissions = new Map<string, number>();

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  let body: EnquiryRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (clean(body.website, 200)) {
    return NextResponse.json({ error: "Spam detected." }, { status: 400 });
  }

  if (
    typeof body.submittedAt === "number" &&
    Date.now() - body.submittedAt < 3000
  ) {
    return NextResponse.json(
      { error: "Please review your enquiry and try again." },
      { status: 400 },
    );
  }

  const customerName = clean(body.customerName, 120);
  const customerEmail = clean(body.customerEmail, 254).toLowerCase();
  const phoneNumber = clean(body.phoneNumber, 40);
  const productName = clean(body.productName, 200);
  const subject = clean(body.subject, 200);
  const message = clean(body.message, 5000);
  const companyName = clean(body.companyName, 200);
  const category = clean(body.category, 200);
  const submissionId = clean(body.submissionId, 80);

  if (customerName.length < 2) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (!isEmail(customerEmail)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!phoneNumber || phoneNumber.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please provide more details about your enquiry." },
      { status: 400 },
    );
  }
  if (!submissionId) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const now = Date.now();
  for (const [key, timestamp] of recentSubmissions) {
    if (now - timestamp > 10 * 60 * 1000) recentSubmissions.delete(key);
  }
  if (recentSubmissions.has(submissionId)) {
    return NextResponse.json(
      { error: "This enquiry has already been submitted." },
      { status: 409 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const enquiryEmail1 = process.env.ENQUIRY_EMAIL_1;
  const enquiryEmail2 = process.env.ENQUIRY_EMAIL_2;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!resendApiKey || !enquiryEmail1 || !enquiryEmail2 || !fromEmail) {
    console.error("Missing enquiry email environment variables.");
    return NextResponse.json(
      { error: "Email service is not configured. Please try again later." },
      { status: 500 },
    );
  }

  if (!isEmail(enquiryEmail1) || !isEmail(enquiryEmail2)) {
    return NextResponse.json(
      { error: "Email service configuration is invalid." },
      { status: 500 },
    );
  }

  const safeName = escapeHtml(customerName);
  const safeEmail = escapeHtml(customerEmail);
  const safePhone = escapeHtml(phoneNumber);
  const safeCompany = escapeHtml(companyName || "Not provided");
  const safeCategory = escapeHtml(category || "General enquiry");
  const safeProduct = escapeHtml(productName || "Not specified");
  const safeSubject = escapeHtml(subject || "New Product Enquiry - NM Industries");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  const html = `
    <div style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,sans-serif;color:#172033">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:auto;background:#fff;border-radius:10px;overflow:hidden;border:1px solid #dbe4ef">
        <tr>
          <td style="background:#182a45;padding:28px;color:#fff">
            <div style="font-size:24px;font-weight:700;letter-spacing:.2px">NM Industries</div>
            <div style="margin-top:6px;color:#dbe8ff;font-size:14px">Industrial Abrasive Solutions</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px">
            <h1 style="margin:0 0 18px;font-size:20px;color:#182a45">${safeSubject}</h1>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">
              <tr><td style="padding:9px;border-bottom:1px solid #edf1f5;font-weight:bold;width:170px">Customer Name</td><td style="padding:9px;border-bottom:1px solid #edf1f5">${safeName}</td></tr>
              <tr><td style="padding:9px;border-bottom:1px solid #edf1f5;font-weight:bold">Customer Email</td><td style="padding:9px;border-bottom:1px solid #edf1f5"><a href="mailto:${safeEmail}" style="color:#1d4ed8">${safeEmail}</a></td></tr>
              <tr><td style="padding:9px;border-bottom:1px solid #edf1f5;font-weight:bold">Phone Number</td><td style="padding:9px;border-bottom:1px solid #edf1f5">${safePhone}</td></tr>
              <tr><td style="padding:9px;border-bottom:1px solid #edf1f5;font-weight:bold">Company / Organization</td><td style="padding:9px;border-bottom:1px solid #edf1f5">${safeCompany}</td></tr>
              <tr><td style="padding:9px;border-bottom:1px solid #edf1f5;font-weight:bold">Product / Category</td><td style="padding:9px;border-bottom:1px solid #edf1f5">${safeProduct}</td></tr>
              <tr><td style="padding:9px;border-bottom:1px solid #edf1f5;font-weight:bold">Category</td><td style="padding:9px;border-bottom:1px solid #edf1f5">${safeCategory}</td></tr>
            </table>
            <h2 style="margin:24px 0 8px;font-size:16px;color:#182a45">Enquiry Message</h2>
            <div style="padding:16px;background:#f8fafc;border-left:4px solid #d97706;border-radius:4px;line-height:1.6">${safeMessage}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #edf1f5;font-size:12px;color:#64748b">
            Submission ID: ${escapeHtml(submissionId)}
          </td>
        </tr>
      </table>
    </div>
  `;

  try {
    recentSubmissions.set(submissionId, now);
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send(
      {
        from: fromEmail,
        to: [enquiryEmail1, enquiryEmail2],
        replyTo: customerEmail,
        subject: subject || "New Product Enquiry - NM Industries",
        html,
      },
      { idempotencyKey: submissionId },
    );

    if (error) {
      recentSubmissions.delete(submissionId);
      console.error("Resend send failed:", error);
      return NextResponse.json(
        { error: "Unable to send your enquiry. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    recentSubmissions.delete(submissionId);
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { error: "Unable to send your enquiry. Please try again." },
      { status: 500 },
    );
  }
}
