import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";
import { describe, expect, it } from "vitest";
import { WithdrawForm } from "@/components/withdraw/withdraw-form";
import { server } from "@/mocks/server";

const VALID_TRON = "TLyqzVGLV1srkB7dToTAEqgDSfPtXRJZYH";
const VALID_AMOUNT = "100";

async function fillForm(
  user: ReturnType<typeof userEvent.setup>,
  { amount = VALID_AMOUNT, destination = VALID_TRON } = {},
) {
  await user.type(screen.getByLabelText(/amount/i), amount);
  await user.type(screen.getByLabelText(/destination/i), destination);
  await user.click(screen.getByRole("checkbox"));
}

describe("WithdrawForm", () => {
  it("happy path: submit valid form → show withdrawal id", async () => {
    const user = userEvent.setup();
    render(<WithdrawForm />);

    await fillForm(user);

    await user.click(screen.getByRole("button", { name: /withdraw/i }));

    await waitFor(() =>
      expect(screen.getByTestId("withdrawal-id")).toBeInTheDocument(),
    );

    const id = screen.getByTestId("withdrawal-id").textContent;
    expect(id).toBeTruthy();
  });

  it("API error: 409 shows friendly message, form data intact", async () => {
    server.use(
      http.post("/api/v1/withdrawals", () =>
        HttpResponse.json(
          { message: "Duplicate request: idempotency key already used" },
          { status: 409 },
        ),
      ),
    );

    const user = userEvent.setup();
    render(<WithdrawForm />);

    await fillForm(user);

    await user.click(screen.getByRole("button", { name: /withdraw/i }));

    await waitFor(() =>
      expect(
        screen.getByText(/idempotency key already used/i),
      ).toBeInTheDocument(),
    );

    // form data intact: amount input still has value
    expect(screen.getByLabelText(/amount/i)).toHaveValue(100);
    expect(screen.getByLabelText(/destination/i)).toHaveValue(VALID_TRON);
  });

  it("double-submit: button disabled during submit, only 1 request made", async () => {
    let requestCount = 0;

    server.use(
      http.post("/api/v1/withdrawals", async () => {
        requestCount++;
        // delay to keep isSubmitting=true long enough to click again
        await new Promise((r) => setTimeout(r, 100));
        const withdrawal = {
          id: "wdl-test",
          amount: 100,
          currency: "USDT",
          destination: VALID_TRON,
          status: "pending",
          idempotency_key: "key",
          created_at: new Date().toISOString(),
        };
        return HttpResponse.json({ data: withdrawal }, { status: 201 });
      }),
    );

    const user = userEvent.setup();
    render(<WithdrawForm />);

    await fillForm(user);

    const submitBtn = screen.getByRole("button", { name: /withdraw/i });

    // click submit
    await user.click(submitBtn);

    // button should be disabled while submitting
    expect(submitBtn).toBeDisabled();

    // try clicking again while disabled
    await user.click(submitBtn);

    // wait for submission to complete
    await waitFor(() =>
      expect(screen.getByTestId("withdrawal-id")).toBeInTheDocument(),
    );

    expect(requestCount).toBe(1);
  });
});
