import { type NextRequest, NextResponse } from "next/server";
import type { Withdrawal } from "@/types/withdrawal";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const withdrawal: Withdrawal = {
    id,
    amount: 0,
    currency: "USDT",
    destination: "TLyqzVGLV1srkB7dToTAEqgDSfPtXRJZYH",
    status: "pending",
    idempotency_key: "83e6f2ae-c87d-4e52-969d-6469b62b25cd",
    created_at: new Date().toISOString(),
  };

  return NextResponse.json(withdrawal);
}
