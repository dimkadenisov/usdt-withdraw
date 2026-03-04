import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Withdrawal } from "@/types/withdrawal";

interface WithdrawalResultProps {
  withdrawal: Withdrawal;
}

export function WithdrawalResult({ withdrawal }: WithdrawalResultProps) {
  return (
    <Card className="border-green-200 bg-green-50">
      <CardHeader>
        <CardTitle className="text-green-800">Withdrawal Submitted</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div>
          <span className="font-medium text-gray-600">ID: </span>
          <span data-testid="withdrawal-id" className="font-mono text-gray-900">
            {withdrawal.id}
          </span>
        </div>
        <div>
          <span className="font-medium text-gray-600">Amount: </span>
          <span className="text-gray-900">
            {withdrawal.amount} {withdrawal.currency}
          </span>
        </div>
        <div>
          <span className="font-medium text-gray-600">Status: </span>
          <span className="capitalize text-gray-900">{withdrawal.status}</span>
        </div>
        <div>
          <span className="font-medium text-gray-600">Destination: </span>
          <span className="break-all font-mono text-gray-900">
            {withdrawal.destination}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
