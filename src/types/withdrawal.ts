export type WithdrawalStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

export type Withdrawal = {
  id: string;
  amount: number;
  currency: string;
  destination: string;
  status: WithdrawalStatus;
  idempotency_key: string;
  created_at: string;
}

export type CreateWithdrawalRequest = {
  amount: number;
  currency: string;
  destination: string;
  idempotency_key: string;
}

export type CreateWithdrawalResponse = {
  data: Withdrawal;
}
