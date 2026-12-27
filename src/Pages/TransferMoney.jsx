
import { useState } from "react";
import "./TransferMoney.css";
import TransferConfirmation from "./TransferConfirmation";
function TransferMoney({ onBackToOverview }) {
  const [fromAccount, setFromAccount] = useState("checking");
  const [toAccount, setToAccount] = useState("savings");
  const [amount, setAmount] = useState("500");
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
const [transferComplete, setTransferComplete] = useState(false);
const [transferDetails, setTransferDetails] = useState(null);
  // Temporary demo account balances
  const accounts = {
    checking: {
      name: "Everyday Checking",
      number: "4821",
      balance: 8430.50,
    },
    savings: {
      name: "Growth Savings",
      number: "1096",
      balance: 16650.00,
    },
  };

  const transferAmount = Number(amount) || 0;
  const from = accounts[fromAccount];
  const to = accounts[toAccount];

  const formatMoney = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (fromAccount === toAccount) {
      setError("Please select two different accounts.");
      return;
    }

    if (transferAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (transferAmount > from.balance) {
      setError("Insufficient account balance.");
      return;
    }

    setLoading(true);

    try {
      // TODO: Connect Transfer API here.
      // Waiting for Backend API endpoint and request format.

      /*
      const response = await fetch("TRANSFER_API_ENDPOINT", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add authorization token when provided
        },
        body: JSON.stringify({
          fromAccount,
          toAccount,
          amount: transferAmount,
          reference,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Transfer failed");
      }
      */

      // Temporary demo transfer
      const transferData = {
        amount: transferAmount,
        from: from.name,
        fromNumber: from.number,
        to: to.name,
        toNumber: to.number,
        reference: reference || "No reference",
        transactionId: "TXN-" + Date.now().toString().slice(-6),
        date: new Date().toLocaleString(),
        fromBalanceAfter: from.balance - transferAmount,
        toBalanceAfter: to.balance + transferAmount,
      };

      setTransferDetails(transferData);
setTransferComplete(true);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
if (transferComplete && transferDetails) {
  return (
    <TransferConfirmation
      transfer={transferDetails}
      onBack={onBackToOverview}
      onAnother={() => {
        setTransferComplete(false);
      }}
    />
  );
}
  return (
    <div className="transfer-page">

      <div className="transfer-heading">
        <h1>Transfer money</h1>
        <p>
          Move money securely between your RSW accounts.
        </p>
      </div>

      <div className="transfer-layout">

        {/* Transfer Form */}
        <div className="transfer-form-card">

          <h3>01&nbsp; Transfer details</h3>

          <form onSubmit={handleSubmit}>

            <div className="transfer-field">
              <label>From account</label>

              <select
                value={fromAccount}
                onChange={(e) => setFromAccount(e.target.value)}
              >
                <option value="checking">
                  Everyday Checking •• 4821
                </option>

                <option value="savings">
                  Growth Savings •• 1096
                </option>
              </select>

              <small>
                Available balance: {formatMoney(from.balance)}
              </small>
            </div>

            <div className="transfer-field">
              <label>To account</label>

              <select
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value)}
              >
                <option value="savings">
                  Growth Savings •• 1096
                </option>

                <option value="checking">
                  Everyday Checking •• 4821
                </option>
              </select>
            </div>

            <div className="transfer-field">
              <label>Amount (USD)</label>

              <input
                type="number"
                min="0.0"
                step="100.00"
                placeholder="$500.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="transfer-field">
              <label>Reference (optional)</label>

              <input
                type="text"
                placeholder="Monthly savings"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </div>

            {error && (
              <p className="transfer-error">{error}</p>
            )}

            <button
              type="submit"
              className="confirm-transfer-btn"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm transfer →"}
            </button>

          </form>
        </div>

        {/* Transfer Summary */}
        <div className="transfer-summary-card">

          <h3>Transfer summary</h3>

          <div className="summary-row">
            <span>Transfer amount</span>
            <strong>{formatMoney(transferAmount)}</strong>
          </div>

          <div className="summary-row">
            <span>Transfer fee</span>
            <strong>$0.00</strong>
          </div>

          <div className="summary-row">
            <span>Estimated arrival</span>
            <strong>Instant</strong>
          </div>

          <div className="summary-balance">
            <p>After this transfer</p>

            <span>
              {from.name}:{" "}
              {formatMoney(from.balance - transferAmount)}
            </span>

            <span>
              {to.name}:{" "}
              {formatMoney(to.balance + transferAmount)}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
export default TransferMoney;
