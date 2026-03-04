"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiError } from "@/lib/api/lib";
import { createWithdrawal } from "@/lib/api/withdrawals";
import { useIdempotencyKey } from "@/lib/hooks/use-idempotency-key";
import {
  type WithdrawFormValues,
  withdrawSchema,
} from "@/lib/schemas/withdraw.schema";
import type { Withdrawal } from "@/types/withdrawal";
import { ErrorBanner } from "./error-banner";
import { WithdrawalResult } from "./withdrawal-result";

function useWithdrawForm() {
  "use no memo"; // because we use react compiler
  return useForm<WithdrawFormValues>({
    resolver: zodResolver(withdrawSchema),
    mode: "onTouched",
    defaultValues: {
      currency: "USDT",
    },
  });
}

export function WithdrawForm() {
  const form = useWithdrawForm();
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful, isValid },
  } = form;

  const { getKey, regenerate } = useIdempotencyKey();
  const withdrawalRef = useRef<Withdrawal | null>(null);

  const onSubmit = async (values: WithdrawFormValues) => {
    try {
      const res = await createWithdrawal({
        ...values,
        idempotency_key: getKey(),
      });
      withdrawalRef.current = res.data;
      regenerate();
    } catch (err) {
      const isNetwork = !(err instanceof ApiError);
      setError("root", {
        type: isNetwork ? "network" : "api",
        message: isNetwork
          ? "Network error. Please retry."
          : (err as ApiError).message,
      });
    }
  };

  const confirmValue = watch("confirm");

  if (isSubmitSuccessful && withdrawalRef.current) {
    return <WithdrawalResult withdrawal={withdrawalRef.current} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="amount">Amount (USDT)</Label>
        <Input
          id="amount"
          type="number"
          inputMode="decimal"
          step="any"
          placeholder="0.00"
          {...register("amount", { valueAsNumber: true })}
          aria-invalid={Boolean(errors.amount)}
        />
        {errors.amount && (
          <p className="text-sm text-red-600">{errors.amount.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Label htmlFor="destination">TRON Destination Address</Label>
        <Input
          id="destination"
          type="text"
          placeholder="T..."
          {...register("destination")}
          aria-invalid={Boolean(errors.destination)}
        />
        {errors.destination && (
          <p className="text-sm text-red-600">{errors.destination.message}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="confirm"
          checked={Boolean(confirmValue)}
          onCheckedChange={(checked) => {
            setValue("confirm", Boolean(checked), {
              shouldValidate: true,
            });
          }}
          aria-invalid={Boolean(errors.confirm)}
        />
        <Label htmlFor="confirm">
          I confirm this withdrawal is correct and irreversible
        </Label>
      </div>
      {errors.confirm && (
        <p className="text-sm text-red-600">{errors.confirm.message}</p>
      )}

      {errors.root && (
        <ErrorBanner
          message={errors.root.message ?? "An error occurred"}
          showRetry={errors.root.type === "network"}
          onRetry={handleSubmit(onSubmit)}
        />
      )}

      <Button
        type="submit"
        disabled={!isValid || isSubmitting}
        className="w-full"
      >
        {isSubmitting ? "Submitting…" : "Withdraw"}
      </Button>
    </form>
  );
}
