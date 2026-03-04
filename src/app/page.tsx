import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WithdrawForm } from "@/components/withdraw/withdraw-form";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Withdraw USDT TRC20</CardTitle>
        </CardHeader>
        <CardContent>
          <WithdrawForm />
        </CardContent>
      </Card>
    </main>
  );
}
