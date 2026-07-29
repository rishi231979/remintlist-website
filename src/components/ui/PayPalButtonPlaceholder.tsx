type PayPalButtonPlaceholderProps = {
  /** Amount to charge, in USD. Unused today — wired through for when real PayPal integration lands. */
  amount: number;
  /** Selected plan id (e.g. "growth"), passed through as the PayPal order/plan reference. */
  planId: string;
  className?: string;
};

/**
 * Disabled stand-in for the real PayPal checkout button.
 *
 * TODO(payments): wire up real PayPal integration here.
 * ------------------------------------------------------------------
 * 1. Install the official SDK: `npm install @paypal/react-paypal-js`
 * 2. Wrap the page (or app root) in <PayPalScriptProvider options={{
 *      clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
 *    }}>.
 * 3. Replace the <button> below with <PayPalButtons />, using the
 *    `amount` and `planId` props already threaded through this
 *    component to build the order:
 *
 *      <PayPalButtons
 *        createOrder={(_, actions) => actions.order.create({
 *          purchase_units: [{
 *            reference_id: planId,
 *            amount: { value: amount.toFixed(2) },
 *          }],
 *        })}
 *        onApprove={(_, actions) => actions.order.capture().then(...)}
 *      />
 *
 * 4. Remove the `disabled` styling/caption once live.
 * No other data plumbing should need to change — `amount` and `planId`
 * are already being computed correctly by PaymentSummary.tsx.
 * ------------------------------------------------------------------
 */
export default function PayPalButtonPlaceholder({
  amount,
  planId,
  className,
}: PayPalButtonPlaceholderProps) {
  return (
    <div className={className} data-plan-id={planId} data-amount={amount}>
      <button
        type="button"
        disabled
        aria-disabled="true"
        className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#FFC439] px-6 py-4 text-body-md font-bold text-[#003087] opacity-60"
      >
        <span
          aria-hidden="true"
          className="flex h-5 w-5 items-center justify-center rounded-full bg-[#003087] text-body-xs font-bold text-[#FFC439]"
        >
          P
        </span>
        Pay with PayPal
      </button>
      <p className="mt-3 text-center text-body-xs text-muted">
        Online payments launching soon — we&apos;ll be in touch to complete
        setup.
      </p>
    </div>
  );
}
