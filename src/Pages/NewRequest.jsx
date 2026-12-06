
import { useState } from "react";
import "./NewRequest.css";

function NewRequest({ onBack })  {
  const [requestType, setRequestType] = useState("Personal loan");
  const [amount, setAmount] = useState("25000");
  const [term, setTerm] = useState("36 months");
  const [purpose, setPurpose] = useState("");
  const [document, setDocument] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const requestTypes = [
    {
      title: "New account",
      description: "Open a checking or savings account",
    },
    {
      title: "Debit / credit card",
      description: "Apply for a card or replacement",
    },
    {
      title: "Personal loan",
      description: "Finance your next chapter",
    },
    {
      title: "Complaint / inquiry",
      description: "We're here to listen",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!confirmed) {
      alert("Please confirm that the information is accurate.");
      return;
    }

    const requestData = {
      requestType,
      amount,
      term,
      purpose,
      document,
    };

    console.log("Request data:", requestData);

    // TODO: Connect this form to the backend API.

    alert("Your request has been submitted successfully!");
  };

  return (
    <div className="requests-page">
        <button
  type="button"
  onClick={onBack}
  className="back-to-requests"
>
  ← Back to my requests
</button>
      <div className="requests-heading">
        <h1>Submit a request</h1>
        <p>Tell us what you need. We'll take it from here.</p>
      </div>

      <div className="requests-layout">
        <form className="request-form-card" onSubmit={handleSubmit}>
          <h3>01 Request type</h3>

          <div className="request-types">
            {requestTypes.map((item) => (
              <div
                key={item.title}
                className={`request-type ${
                  requestType === item.title ? "selected" : ""
                }`}
                onClick={() => setRequestType(item.title)}
              >
                <div className="request-type-title">
                  <span className="request-radio">
                    {requestType === item.title && (
                      <span className="request-radio-dot"></span>
                    )}
                  </span>
                  <strong>{item.title}</strong>
                </div>

                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <div className="request-fields">
            <div className="request-field">
              <label>Requested amount (USD)</label>
              <input
                type="number"
                min="1"
                placeholder="$25,000.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="request-field">
              <label>Repayment term</label>
              <select
                value={term}
                onChange={(e) => setTerm(e.target.value)}
              >
                <option>12 months</option>
                <option>24 months</option>
                <option>36 months</option>
                <option>48 months</option>
                <option>60 months</option>
              </select>
            </div>

            <div className="request-field full-width">
              <label>Purpose</label>
              <input
                type="text"
                placeholder="Tell us the purpose of your request"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                required
              />
            </div>

            <div className="request-field full-width">
              <label>Supporting document</label>

              <label className="request-file-box">
                <span>
                  {document
                    ? document.name
                    : "Choose a file (PDF, DOC or DOCX)"}
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setDocument(e.target.files[0])}
                />
                <span className="file-upload-icon">↗</span>
              </label>
            </div>
          </div>

          <label className="request-confirm">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <span>I confirm that the information provided is accurate.</span>
          </label>

          <button type="submit" className="submit-request-btn">
            Submit request <span>→</span>
          </button>
        </form>

        <div className="request-info-card">
          <h3>A clear path forward</h3>

          <div className="request-steps">
            <p><span>1</span> Submit your request</p>
            <p><span>2</span> Our team reviews the details</p>
            <p><span>3</span> Manager reviews if required</p>
            <p><span>4</span> Get notified of the decision</p>
          </div>

          <p className="request-review-time">
            Typical review: 1-3 business days
          </p>
        </div>
      </div>
    </div>
  );
}
export default NewRequest;
