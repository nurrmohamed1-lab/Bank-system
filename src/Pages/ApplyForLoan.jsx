
import { useMemo, useState } from "react";
import "./ApplyForLoan.css";

/*
  API CONFIGURATION

  Add the backend URLs here when you receive them.

  Example:
  API_BASE_URL = "http://localhost:5000";

  applyLoan: "/api/loans/apply"
  loanOffers: "/api/loans/offers"
*/

const API_BASE_URL = "";

const API_ENDPOINTS = {
  applyLoan: "",
  loanOffers: "",
};

// Demo interest rate. Replace with the rate returned by the backend.
const DEMO_INTEREST_RATE = 8.4;

const CURRENCY = "USD";

const LOAN_TYPES = [
  {
    id: "personal",
    name: "Personal Loan",
    description: "Everyday plans",
    icon: "▣",
  },
  {
    id: "home",
    name: "Home Loan",
    description: "Buy or refinance",
    icon: "⌂",
  },
  {
    id: "car",
    name: "Car Loan",
    description: "New or used vehicles",
    icon: "▱",
  },
  {
    id: "education",
    name: "Education Loan",
    description: "Tuition and expenses",
    icon: "♧",
  },
  {
    id: "business",
    name: "Business Loan",
    description: "Invest in your growth",
    icon: "▣",
  },
];

const PURPOSE_OPTIONS = {
  personal: [
    "Home improvements",
    "Medical expenses",
    "Debt consolidation",
    "Personal expenses",
    "Other",
  ],
  home: [
    "Buy a new home",
    "Buy land",
    "Home renovation",
    "Refinancing",
    "Other",
  ],
  car: [
    "Purchase a new car",
    "Purchase a used car",
    "Car maintenance",
    "Other",
  ],
  education: [
    "University tuition",
    "Study materials",
    "Training courses",
    "Other",
  ],
  business: [
    "Start a business",
    "Business expansion",
    "Equipment purchase",
    "Working capital",
    "Other",
  ],
};

const INITIAL_FORM = {
  loanAmount: "12000",
  loanPurpose: "Home improvements",
  durationMonths: "36",
  monthlyIncome: "",
  employmentStatus: "Employed",
  employmentType: "Full time",
  additionalNotes: "",
};

const formatMoney = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
};

function calculateLoan(amount, annualRate, duration) {
  const principal = Number(amount);
  const months = Number(duration);
  const monthlyRate = Number(annualRate) / 100 / 12;

  if (!principal || !months || principal < 0) {
    return {
      monthlyPayment: 0,
      totalInterest: 0,
      totalRepayment: 0,
    };
  }

  let monthlyPayment;

  if (monthlyRate === 0) {
    monthlyPayment = principal / months;
  } else {
    monthlyPayment =
      (principal * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -months));
  }

  const totalRepayment = monthlyPayment * months;
  const totalInterest = totalRepayment - principal;

  return {
    monthlyPayment,
    totalInterest,
    totalRepayment,
  };
}

function ApplyForLoan() {
  const [selectedLoan, setSelectedLoan] = useState("personal");

  const [formData, setFormData] = useState(INITIAL_FORM);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [feedback, setFeedback] = useState(null);

  const interestRate = DEMO_INTEREST_RATE;

  const loanCalculation = useMemo(() => {
    return calculateLoan(
      formData.loanAmount,
      interestRate,
      formData.durationMonths
    );
  }, [
    formData.loanAmount,
    formData.durationMonths,
    interestRate,
  ]);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedback(null);
  };

  const handleLoanTypeChange = (loanId) => {
    setSelectedLoan(loanId);

    setFormData((previous) => ({
      ...previous,
      loanPurpose: PURPOSE_OPTIONS[loanId][0],
    }));

    setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFeedback(null);

    // API URL will be added when the backend provides it.
    if (!API_ENDPOINTS.applyLoan) {
      setFeedback({
        type: "info",
        message:
          "Your Request is Currntely under review.We'll notify you once there's an update",
      });

      return;
    }

    const endpoint = API_ENDPOINTS.applyLoan.startsWith("http")
      ? API_ENDPOINTS.applyLoan
      : `${API_BASE_URL}${API_ENDPOINTS.applyLoan}`;

    const payload = {
      loanType: selectedLoan,
      loanAmount: Number(formData.loanAmount),
      loanPurpose: formData.loanPurpose,
      durationMonths: Number(formData.durationMonths),
      monthlyIncome: Number(formData.monthlyIncome),
      employmentStatus: formData.employmentStatus,
      employmentType: formData.employmentType,
      additionalNotes: formData.additionalNotes,
    };

    try {
      setIsSubmitting(true);

      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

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
          responseData.message || "Failed to submit loan request."
        );
      }

      setFeedback({
        type: "success",
        message:
          responseData.message ||
          "Your loan request has been submitted successfully.",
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

  const selectedLoanName =
    LOAN_TYPES.find((loan) => loan.id === selectedLoan)?.name;

  return (
    <div className="apply-loan-page">

      {/* Page Banner */}

      <section className="loan-banner">
        <div className="loan-banner-content">
          <span className="loan-eyebrow">
            LOAN CENTER / APPLY
          </span>

          <h1>Apply for a Loan</h1>

          <p>
            Find financing for your next step. Explore loan options,
            estimate your payments, and submit a request for review.
          </p>
        </div>

        <div className="loan-banner-decoration"></div>
      </section>

      {/* Loan Types */}

      <section className="loan-types-section">

        <div className="loan-section-heading">
          <h2>Choose a loan type</h2>
          <p>Select the option that best fits what you need.</p>
        </div>

        <div className="loan-types-grid">
          {LOAN_TYPES.map((loan) => (
            <button
              type="button"
              key={loan.id}
              className={
                "loan-type-card " +
                (selectedLoan === loan.id ? "selected" : "")
              }
              onClick={() => handleLoanTypeChange(loan.id)}
              aria-pressed={selectedLoan === loan.id}
            >
              <span className="loan-type-icon">
                {loan.icon}
              </span>

              <strong>{loan.name}</strong>

              <small>{loan.description}</small>
            </button>
          ))}
        </div>

      </section>

      {/* Application + Calculator */}

      <div className="loan-application-layout">

        {/* Application Form */}

        <section className="loan-form-card">

          <div className="loan-form-heading">
            <h2>Application details</h2>

            <p>
              Selected:
              <strong>{selectedLoanName}</strong>
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="loan-form-grid">

              {/* Loan Amount */}

              <div className="loan-field">
                <label htmlFor="loanAmount">
                  Loan Amount
                </label>

                <input
                  id="loanAmount"
                  type="number"
                  name="loanAmount"
                  min="1"
                  step="1"
                  value={formData.loanAmount}
                  onChange={updateField}
                  placeholder="Enter loan amount"
                  required
                />
              </div>

              {/* Loan Purpose */}

              <div className="loan-field">
                <label htmlFor="loanPurpose">
                  Loan Purpose
                </label>

                <select
                  id="loanPurpose"
                  name="loanPurpose"
                  value={formData.loanPurpose}
                  onChange={updateField}
                  required
                >
                  {PURPOSE_OPTIONS[selectedLoan].map((purpose) => (
                    <option key={purpose} value={purpose}>
                      {purpose}
                    </option>
                  ))}
                </select>
              </div>

              {/* Loan Duration */}

              <div className="loan-field">
                <label htmlFor="durationMonths">
                  Loan Duration
                </label>

                <select
                  id="durationMonths"
                  name="durationMonths"
                  value={formData.durationMonths}
                  onChange={updateField}
                  required
                >
                  <option value="12">12 months</option>
                  <option value="24">24 months</option>
                  <option value="36">36 months</option>
                  <option value="48">48 months</option>
                  <option value="60">60 months</option>
                  <option value="84">84 months</option>
                  <option value="120">120 months</option>
                </select>
              </div>

              {/* Monthly Income */}

              <div className="loan-field">
                <label htmlFor="monthlyIncome">
                  Monthly Income
                </label>

                <input
                  id="monthlyIncome"
                  type="number"
                  name="monthlyIncome"
                  min="0"
                  step="1"
                  value={formData.monthlyIncome}
                  onChange={updateField}
                  placeholder="Enter monthly income"
                  required
                />
              </div>

              {/* Employment Status */}

              <div className="loan-field">
                <label htmlFor="employmentStatus">
                  Employment Status
                </label>

                <select
                  id="employmentStatus"
                  name="employmentStatus"
                  value={formData.employmentStatus}
                  onChange={updateField}
                  required
                >
                  <option value="Employed">Employed</option>
                  <option value="Self-employed">Self-employed</option>
                  <option value="Unemployed">Unemployed</option>
                  <option value="Student">Student</option>
                  <option value="Retired">Retired</option>
                </select>
              </div>

              {/* Employment Type */}

              <div className="loan-field">
                <label htmlFor="employmentType">
                  Employment Type
                </label>

                <select
                  id="employmentType"
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={updateField}
                  required
                >
                  <option value="Full time">Full time</option>
                  <option value="Part time">Part time</option>
                  <option value="Freelancer">Freelancer</option>
                  <option value="Business owner">Business owner</option>
                  <option value="Not applicable">Not applicable</option>
                </select>
              </div>

              {/* Additional Notes */}

              <div className="loan-field loan-full-width">
                <label htmlFor="additionalNotes">
                  Additional Notes (optional)
                </label>

                <textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={updateField}
                  placeholder="Write any additional information..."
                  rows="3"
                />
              </div>

            </div>

            {/* Feedback */}

            {feedback && (
              <div className={`loan-feedback ${feedback.type}`} role="status">
                {feedback.message}
              </div>
            )}

            {/* Submit */}

            <div className="loan-submit-row">

              <button
                type="submit"
                className="loan-submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Submit Loan Request"}

                <span>→</span>
              </button>

              <p>
                Submission does not guarantee approval.
              </p>

            </div>

          </form>

        </section>

        {/* Loan Calculator */}

        <aside className="loan-calculator-card">

          <h2>Loan calculator</h2>

          <p className="calculator-subtitle">
            Illustrative estimate · {CURRENCY}
          </p>

          <div className="monthly-installment">
            <span>Estimated monthly installment</span>

            <strong>
              {formatMoney(loanCalculation.monthlyPayment)}
            </strong>
          </div>

          <div className="calculator-details">

            <div>
              <span>Requested amount</span>
              <strong>{formatMoney(formData.loanAmount)}</strong>
            </div>

            <div>
              <span>Interest rate</span>
              <strong>{interestRate.toFixed(2)}% APR</strong>
            </div>

            <div>
              <span>Loan duration</span>
              <strong>{formData.durationMonths} months</strong>
            </div>

            <div>
              <span>Total interest</span>
              <strong>{formatMoney(loanCalculation.totalInterest)}</strong>
            </div>

            <div>
              <span>Total repayment</span>
              <strong>{formatMoney(loanCalculation.totalRepayment)}</strong>
            </div>

          </div>

          <p className="calculator-note">
            Estimates are illustrative, exclude fees, and may change
            after review and approval.
          </p>

        </aside>

      </div>

    </div>
  );
}

export default ApplyForLoan;
