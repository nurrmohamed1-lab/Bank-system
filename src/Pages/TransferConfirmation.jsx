
import "./TransferConfirmation.css";

function TransferConfirmation({
  transfer,
  onBack,
  onAnother,
}) {
  const formatMoney = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  return (
    <div className="transfer-confirmation-page">

      <div className="confirmation-heading">
        <h1>Transfer complete</h1>
        <p>Your money is right where you need it.</p>
      </div>

      <div className="confirmation-card">

        <div className="success-badge">
          ✓ Sent
        </div>

        <h2>{formatMoney(transfer.amount)}</h2>

        <p className="success-description">
          Transferred successfully
        </p>

        <div className="confirmation-details">

          <div>
            <span>From</span>
            <p>
              {transfer.from} •• {transfer.fromNumber}
            </p>
          </div>

          <div>
            <span>To</span>
            <p>
              {transfer.to} •• {transfer.toNumber}
            </p>
          </div>

          <div>
            <span>Reference</span>
            <p>{transfer.reference}</p>
          </div>

          <div>
            <span>Transaction ID</span>
            <p>{transfer.transactionId}</p>
          </div>

          <div>
            <span>Date</span>
            <p>{transfer.date}</p>
          </div>

        </div>

        <div className="confirmation-buttons">

          <button
            className="back-overview-btn"
            onClick={onBack}
          >
            Back to overview
          </button>

          <button
            className="another-transfer-btn"
            onClick={onAnother}
          >
            Make another transfer
          </button>

        </div>

      </div>

    </div>
  );
}

export default TransferConfirmation;
