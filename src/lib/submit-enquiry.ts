export type EnquiryPayload = {
  customerName: string;
  customerEmail: string;
  phoneNumber: string;
  productName?: string;
  subject?: string;
  message: string;
  companyName?: string;
  category?: string;
  website?: string;
  submittedAt: number;
  submissionId: string;
};

export async function submitEnquiry(payload: EnquiryPayload) {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({ error: "Unable to send your enquiry." }));

  if (!response.ok) {
    throw new Error(data.error || "Unable to send your enquiry.");
  }

  return data;
}
