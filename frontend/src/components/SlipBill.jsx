import React, { forwardRef } from "react";

const SlipBill = forwardRef(({ customer }, ref) => {
  if (!customer) return null;

  const totals = customer.transactions.reduce(
    (acc, t) => {
      if (t.type === "purchase") acc.purchased += t.amount;
      if (t.type === "payment") acc.paid += t.amount;
      return acc;
    },
    { purchased: 0, paid: 0 }
  );

  const balance = totals.purchased - totals.paid;

    <style>
        {`
        @media print {
        body {
            margin: 0;
        }
        @page {
            size: auto;
            margin: 5mm;
        }
        }
        `}
    </style>

  return (
    <div
        ref={ref}
        style={{
            width: "280px",        // important
            padding: "10px",
            fontFamily: "monospace",
            fontSize: "12px",
            lineHeight: "1.6",
            margin: "0"
        }}
        >
      <h3 style={{ textAlign: "center" }}>Shop Ledger</h3>
      <hr />

      <p><strong>Customer:</strong> {customer.name}</p>
      <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
      <p><strong>Time:</strong> {new Date().toLocaleTimeString()}</p>

      <hr />

      <p>Total Purchased : ₹{totals.purchased}</p>
      <p>Total Paid      : ₹{totals.paid}</p>
      <p>Balance         : ₹{balance}</p>

      <hr />
      <p style={{ textAlign: "center" }}>Thank You 🙏</p>
    </div>
  );
});

export default SlipBill;