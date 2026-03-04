import { z } from "zod";

const baseWithdrawalSchema = z.object({
  amount: z.number("Amount must be > 0").positive("Amount must be > 0"),
  currency: z.literal("USDT"),
  destination: z
    .string()
    .regex(/^T[1-9A-HJ-NP-Za-km-z]{33}$/, "Invalid TRON address"),
});

export const withdrawSchema = baseWithdrawalSchema.extend({
  confirm: z.boolean().refine((value) => value, "Confirmation is required"),
});

export const createWithdrawalSchema = baseWithdrawalSchema.extend({
  idempotency_key: z.uuid(),
});

export type WithdrawFormValues = z.infer<typeof withdrawSchema>;
