import type {
  CreateWithdrawalRequest,
  CreateWithdrawalResponse,
  Withdrawal,
} from "@/types/withdrawal";
import { handleResponse } from "./lib";

export async function createWithdrawal(
  data: CreateWithdrawalRequest,
): Promise<CreateWithdrawalResponse> {
  const res = await fetch("/api/v1/withdrawals", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<CreateWithdrawalResponse>(res);
}

export async function getWithdrawal(id: string): Promise<Withdrawal> {
  const res = await fetch(`/api/v1/withdrawals/${id}`);
  return handleResponse<Withdrawal>(res);
}
