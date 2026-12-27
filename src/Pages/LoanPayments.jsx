
import { useMemo, useState } from "react";
import "./LoanPayments.css";

/*
  API CONFIGURATION

  Add the backend URLs when they become available.

  Example:
  API_BASE_URL = "http://localhost:5000";

  makePayment: "/api/loans/payments"
  loanDetails: "/api/loans/my-loans"
  paymentSchedule: "/api/loans/schedule"
  paymentHistory: "/api/loans/payment-history"

  The page currently uses DEMO DATA.
*/

const API_BASE_URL = "";

const API_ENDPOINTS = {
  makePayment: "",
  loanDetails: "",
  paymentSchedule: "",
  paymentHistory: "",
};

// Demo data only. Replace with backend response when API is available.
const DEMO_LOAN = {
  id: "LN-10482",
  name: "Car Loan",
  status: "Approved",
  approvedAmount: 18000,
  interestRate: 6.6,
  durationMonths: 36,
  totalRepayment: 19890.06,
  remainingBalance: 18785.06,
  monthlyInstallment: 552.50,
  paidInstallments: 2,
  totalPaid: 1105,
  nextPaymentDue: new Date(2026, 11, 28),
};

const DEMO_PAYMENT_HISTORY = [
  {
    id: "PAY-47128",
    installment: 2,
    date: new Date(2026, 10, 28),
    amount: 552.50,
    status: "Paid",
  },
  {
    id: "PAY-45206",
    installment: 1,
    date: new Date(2026, 9, 28),
    amount: 552.50,
    status: "Paid",
  },
];

const DEMO_ACCOUNTS = [
  {
    id: "checking-4821",
    name: "Everyday Checking",
    number: "4821",
  },
  {
    id: "savings-1096",
    name: "Growth Savings",
    number: "1096",
  },
];

const CURRENCY = "USD";

const formatMoney = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
};

const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
};

function generatePaymentSchedule(loan) {
  const startDate = new Date(2026, 9, 28);

  return Array.from(
    { length: loan.durationMonths },
    (_, index) => {
      const dueDate = new Date(
        startDate.getFullYear(),
        startDate.getMonth() + index,
        28
      );

      const isPaid = index < loan.paidInstallments;

      return {
        number: index + 1,
        dueDate,
        amount: loan.monthlyInstallment,
        status: isPaid ? "Paid" : "Upcoming",
        paymentDate: isPaid ? dueDate : null,
      };
    }
  );
}

function LoanPayments() {
  const [loan] = useState(DEMO_LOAN);

  const [scheduleExpanded, setScheduleExpanded] = useState(false);

  const [paymentOption, setPaymentOption] = useState("next");

  const [customAmount, setCustomAmount] = useState("");

  const [paymentMethod, setPaymentMethod] = useState(
    "linked_account_debit"
  );

  const [selectedAccount, setSelectedAccount] = useState(
    DEMO_ACCOUNTS[0].id
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [feedback, setFeedback] = useState(null);

  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const [paymentHistory] = useState(DEMO_PAYMENT_HISTORY);

  const paymentSchedule = useMemo(
    () => generatePaymentSchedule(loan),
    [loan]
  );

  const visibleSchedule = scheduleExpanded
    ? paymentSchedule
    : paymentSchedule.slice(0, 5);

  // Calculate payment total according to the selected option.
  const paymentTotal = useMemo(() => {
    if (paymentOption === "next") {
      return loan.monthlyInstallment;
    }

    if (paymentOption === "remaining") {
      return loan.remainingBalance;
    }

    if (paymentOption === "custom") {
      return Number(customAmount) || 0;
    }

    return 0;
  }, [paymentOption, customAmount, loan]);

  const selectedAccountData = DEMO_ACCOUNTS.find(
    (account) => account.id === selectedAccount
  );

  const handlePaymentOptionChange = (event) => {
    setPaymentOption(event.target.value);
    setCustomAmount("");
    setFeedback(null);
  };

  const handlePayNow = async (event) => {
    event.preventDefault();

    setFeedback(null);

    if (paymentTotal <= 0) {
      setFeedback({
        type: "error",
        message: "Please enter a valid payment amount.",
      });
      return;
    }

    if (paymentTotal > loan.remainingBalance) {
      setFeedback({
        type: "error",
        message: "The payment cannot exceed the remaining loan balance.",
      });
      return;
    }

    // Do not simulate a successful payment without a backend.
    if (!API_ENDPOINTS.makePayment) {
      setFeedback({
        type: "info",
        message:
          "The Payment API is not connected yet. No payment has been made. Your payment form is ready for backend integration.",
      });
      return;
    }

    const endpoint = API_ENDPOINTS.makePayment.startsWith("http")
      ? API_ENDPOINTS.makePayment
      : `${API_BASE_URL}${API_ENDPOINTS.makePayment}`;

    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    const payload = {
      loanId: loan.id,
      amount: paymentTotal,
      currency: CURRENCY,
      paymentMethod,
      accountId: selectedAccount,
    };

    try {
      setIsSubmitting(true);

      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          responseData.message || "Payment could not be processed."
        );
      }

      setFeedback({
        type: "success",
        message:
          responseData.message ||
          "Your payment was processed successfully.",
      });

      setSelectedReceipt({
        id: responseData.paymentId || responseData.reference || "",
        installment: null,
        date: responseData.paymentDate
          ? new Date(responseData.paymentDate)
          : new Date(),
        amount: paymentTotal,
        status: "Paid",
        loanName: loan.name,
        loanId: loan.id,
      });

    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const openReceipt = (payment) => {
    setSelectedReceipt({
      ...payment,
      loanName: loan.name,
      loanId: loan.id,
    });
  };

  return (
    <div className="loan-payments-page">

      {/* Page Banner */}

      <section className="payments-banner">

        <div className="payments-banner-content">
          <span className="payments-eyebrow">
            LOAN CENTER / REPAY
          </span>

          <h1>Loan Payments</h1>

          <p>
            Pay an installment, check due dates, and find receipts
            for your approved loans.
          </p>
        </div>

        <div className="payments-banner-decoration"></div>

      </section>

      {/* Loan Summary */}

      <section className="loan-summary-card">

        <div className="loan-summary-heading">

          <div>
            <h2>{loan.name}</h2>
            <p>Loan ID: {loan.id}</p>
          </div>

          <span className="loan-status approved">
            <span className="status-dot"></span>
            {loan.status}
          </span>

        </div>

        <div className="loan-summary-grid">

          <div className="summary-item">
            <span>Approved amount</span>
            <strong>{formatMoney(loan.approvedAmount)}</strong>
          </div>

          <div className="summary-item">
            <span>Interest rate</span>
            <strong>{loan.interestRate.toFixed(2)}% APR</strong>
          </div>

          <div className="summary-item">
            <span>Loan duration</span>
            <strong>{loan.durationMonths} months</strong>
          </div>

          <div className="summary-item">
            <span>Total repayment</span>
            <strong>{formatMoney(loan.totalRepayment)}</strong>
          </div>

          <div className="summary-item">
            <span>Remaining balance</span>
            <strong>{formatMoney(loan.remainingBalance)}</strong>
          </div>

        </div>

        {/* Installment Overview */}

        <div className="installment-overview">

          <h3>Installment overview</h3>

          <div className="installment-grid">

            <div>
              <span>Monthly installment</span>
              <strong>{formatMoney(loan.monthlyInstallment)}</strong>
            </div>

            <div>
              <span>Next payment due</span>
              <strong>{formatDate(loan.nextPaymentDue)}</strong>
            </div>

            <div>
              <span>Paid installments</span>
              <strong>
                {loan.paidInstallments} of {loan.durationMonths}
              </strong>
            </div>

            <div>
              <span>Remaining installments</span>
              <strong>
                {loan.durationMonths - loan.paidInstallments}
              </strong>
            </div>

            <div>
              <span>Total amount paid</span>
              <strong>{formatMoney(loan.totalPaid)}</strong>
            </div>

          </div>

        </div>

      </section>

      {/* Payment Schedule + Make Payment */}

      <div className="payments-main-grid">

        {/* Payment Schedule */}

        <section className="payment-schedule-card">

          <div className="payment-section-heading">
            <h2>Payment schedule</h2>

            <p>
              Installments 01–
              {String(visibleSchedule.length).padStart(2, "0")} of{" "}
              {loan.durationMonths} · {CURRENCY}
            </p>
          </div>

          <div className="schedule-table-wrapper">

            <table className="schedule-table">

              <thead>
                <tr>
                  <th>No.</th>
                  <th>Due date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment date</th>
                </tr>
              </thead>

              <tbody>

                {visibleSchedule.map((installment) => (
                  <tr key={installment.number}>

                    <td>
                      {String(installment.number).padStart(2, "0")}
                    </td>

                    <td>{formatDate(installment.dueDate)}</td>

                    <td>
                      <strong>{formatMoney(installment.amount)}</strong>
                    </td>

                    <td>
                      <span
                        className={
                          "installment-status " +
                          installment.status.toLowerCase()
                        }
                      >
                        <span className="status-dot"></span>
                        {installment.status}
                      </span>
                    </td>

                    <td>
                      {installment.paymentDate
                        ? formatDate(installment.paymentDate)
                        : "—"}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <button
            type="button"
            className="schedule-toggle-button"
            onClick={() => setScheduleExpanded(!scheduleExpanded)}
          >
            {scheduleExpanded
              ? "Show fewer installments"
              : "View remaining installments"}

            <span>{scheduleExpanded ? "↑" : "→"}</span>
          </button>

        </section>

        {/* Make a Payment */}

        <section className="make-payment-card">

          <h2>Make a payment</h2>

          <p className="payment-card-description">
            Only approved loans can accept payments.
          </p>

          <form onSubmit={handlePayNow}>

            {/* Select Loan */}

            <div className="payment-field">

              <label htmlFor="paymentLoan">
                Select Loan
              </label>

              <select id="paymentLoan" value={loan.id} disabled>
                <option value={loan.id}>
                  {loan.name} · {loan.id}
                </option>
              </select>

            </div>

            {/* Payment Amount */}

            <div className="payment-field">

              <label htmlFor="paymentAmount">
                Select Payment Amount
              </label>

              <select
                id="paymentAmount"
                value={paymentOption}
                onChange={handlePaymentOptionChange}
              >
                <option value="next">
                  Next installment · {formatMoney(loan.monthlyInstallment)}
                </option>

                <option value="remaining">
                  Full remaining balance · {formatMoney(loan.remainingBalance)}
                </option>

                <option value="custom">
                  Custom amount
                </option>
              </select>

            </div>

            {paymentOption === "custom" && (
              <div className="payment-field">

                <label htmlFor="customPaymentAmount">
                  Custom Payment Amount
                </label>

                <input
                  id="customPaymentAmount"
                  type="number"
                  min="0.01"
                  max={loan.remainingBalance}
                  step="0.01"
                  value={customAmount}
                  onChange={(event) => {
                    setCustomAmount(event.target.value);
                    setFeedback(null);
                  }}
                  placeholder="Enter payment amount"
                  required
                />

              </div>
            )}

            {/* Payment Method */}

            <div className="payment-field">

              <label htmlFor="paymentMethod">
                Select Payment Method
              </label>

              <select
                id="paymentMethod"
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
              >
                <option value="linked_account_debit">
                  Linked account debit
                </option>

                <option value="bank_transfer">
                  Bank transfer
                </option>
              </select>

            </div>

            {/* Linked Account */}

            <div className="payment-field">

              <label htmlFor="linkedAccount">
                Linked bank account
              </label>

              <select
                id="linkedAccount"
                value={selectedAccount}
                onChange={(event) => setSelectedAccount(event.target.value)}
              >
                {DEMO_ACCOUNTS.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name} •• {account.number}
                  </option>
                ))}
              </select>

            </div>

            {/* Payment Total */}

            <div className="payment-total-row">

              <span>Payment total</span>

              <strong>{formatMoney(paymentTotal)}</strong>

            </div>

            {/* Feedback */}

            {feedback && (
              <div
                className={`payment-feedback ${feedback.type}`}
                role="status"
              >
                {feedback.message}
              </div>
            )}

            {/* Pay Button */}

            <button
              type="submit"
              className="pay-now-button"
              disabled={isSubmitting || loan.status !== "Approved"}
            >
              {isSubmitting ? "Processing..." : "Pay Now"}
              <span>→</span>
            </button>

          </form>

        </section>

      </div>

      {/* Payment History */}

      <section className="payment-history-card">

        <div className="payment-section-heading">
          <h2>Payment history</h2>

          <p>
            Posted payments and receipts for {loan.id}.
          </p>
        </div>

        {paymentHistory.length > 0 ? (

          <div className="payment-history-list">

            {paymentHistory.map((payment) => (

              <div className="payment-history-item" key={payment.id}>

                <div className="history-payment-info">

                  <strong>
                    Installment{" "}
                    {String(payment.installment).padStart(2, "0")}
                    {" "}· {payment.id}
                  </strong>

                  <span>{formatDate(payment.date)}</span>

                </div>

                <strong className="history-amount">
                  {formatMoney(payment.amount)}
                </strong>

                <button
                  type="button"
                  className="receipt-button"
                  onClick={() => openReceipt(payment)}
                >
                  View receipt ↗
                </button>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-payment-history">
            No payments have been recorded yet.
          </div>

        )}

      </section>

      {/* Receipt Modal */}

      {selectedReceipt && (

        <div
          className="receipt-modal-overlay"
          onClick={() => setSelectedReceipt(null)}
        >

          <div
            className="receipt-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="receiptTitle"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="receipt-close-button"
              onClick={() => setSelectedReceipt(null)}
              aria-label="Close receipt"
            >
              ✕
            </button>

            <div className="receipt-icon">✓</div>

            <h2 id="receiptTitle">Payment receipt</h2>

            <p className="receipt-subtitle">
              Payment information
            </p>

            <div className="receipt-amount">
              {formatMoney(selectedReceipt.amount)}
            </div>

            <div className="receipt-details">

              <div>
                <span>Loan</span>
                <strong>{selectedReceipt.loanName}</strong>
              </div>

              <div>
                <span>Loan ID</span>
                <strong>{selectedReceipt.loanId}</strong>
              </div>

              <div>
                <span>Payment reference</span>
                <strong>{selectedReceipt.id || "Not provided"}</strong>
              </div>

              <div>
                <span>Payment date</span>
                <strong>{formatDate(selectedReceipt.date)}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong className="receipt-paid-status">Paid</strong>
              </div>

            </div>

            <button
              type="button"
              className="receipt-done-button"
              onClick={() => setSelectedReceipt(null)}
            >
              Close receipt
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default LoanPayments;
