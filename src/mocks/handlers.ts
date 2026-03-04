import { HttpResponse, http } from "msw";
import type { Withdrawal } from "@/types/withdrawal";

const store = new Map<string, Withdrawal>();

export const handlers = [
  http.post("/api/v1/withdrawals", async ({ request }) => {
    const body = (await request.json()) as {
      amount: number;
      currency: string;
      destination: string;
      idempotency_key: string;
    };

    const { amount, currency, destination, idempotency_key } = body;

    if (store.has(idempotency_key)) {
      return HttpResponse.json(
        { message: "Duplicate request: idempotency key already used" },
        { status: 409 },
      );
    }

    const withdrawal: Withdrawal = {
      id: `wdl-${Date.now()}`,
      amount,
      currency,
      destination,
      status: "pending",
      idempotency_key,
      created_at: new Date().toISOString(),
    };

    store.set(idempotency_key, withdrawal);

    return HttpResponse.json({ data: withdrawal }, { status: 201 });
  }),

  http.get("/api/v1/withdrawals/:id", ({ params }) => {
    const id = params.id as string;
    const withdrawal: Withdrawal = {
      id,
      amount: 0,
      currency: "USDT",
      destination: "",
      status: "pending",
      idempotency_key: "",
      created_at: new Date().toISOString(),
    };
    return HttpResponse.json(withdrawal);
  }),
];
