import { type NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { createWithdrawalSchema } from "@/lib/schemas/withdraw.schema";
import type { Withdrawal } from "@/types/withdrawal";

const store = new Map<string, Withdrawal>();

export async function POST(req: NextRequest) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const result = createWithdrawalSchema.safeParse(raw);
  if (!result.success) {
    return NextResponse.json(
      { message: result.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 },
    );
  }

  if (store.has(result.data.idempotency_key)) {
    return NextResponse.json(
      { message: "Duplicate request: idempotency key already used" },
      { status: 409 },
    );
  }

  const withdrawal: Withdrawal = {
    ...result.data,
    id: uuidv4(),
    status: "pending",
    created_at: new Date().toISOString(),
  };

  store.set(result.data.idempotency_key, withdrawal);

  return NextResponse.json({ data: withdrawal }, { status: 201 });
}
