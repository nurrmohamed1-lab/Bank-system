
import { useEffect, useState } from "react";
import "./MyLoans.css";

/*
  API CONFIGURATION

  Add the backend URL when it becomes available.

  Example:
  API_BASE_URL = "http://localhost:5000";

  myLoans: "/api/loans/my-loans"

  Expected response:
  {
    "applications": [
      {
        "id": "LN-10482",
        "loanType": "Car Loan",
        "requestedAmount": 18000,
        "applicationDate": "2026-09-14",
        "durationMonths": 36,
        "interestRate": 6.6,
        "status": "Approved",
        "approvedAmount": 18000,
        "approvedDate": "2026-09-21",
        "repaymentStart": "2026-10-28",
        "monthlyInstallment": 552.50,
        "totalInterest": 1890.06,
        "totalRepayment": 19890.06,
        "remainingBalance": 18785.06
      }
    ]
  }
*/

const API_BASE_URL = "";

const API_ENDPOINTS = {
  myLoans: "",
};

const CURRENCY = "USD";

// Demo data until the backend API is connected.

const DEMO_APPLICATIONS = [
  {
    id: "LN-10588",
    loanType: "Home Loan",
    requestedAmount: 85000,
    applicationDate: "2026-12-18",
    durationMonths: 120,
    interestRate: 6.9,
    status: "Pending",
  },
  {
    id: "LN-10482",
    loanType: "Car Loan",
    requestedAmount: 18000,
    applicationDate: "2026-09-14",
    durationMonths: 36,
    interestRate: 6.6,
    status: "Approved",
    approvedAmount: 18000,
    approvedDate: "2026-09-21",
    repaymentStart: "2026-10-28",
    monthlyInstallment: 552.50,
    totalInterest: 1890.06,
    totalRepayment: 19890.06,
    remainingBalance: 18785.06,
  },
  {
    id: "LN-10376",
    loanType: "Business Loan",
    requestedAmount: 25000,
    applicationDate: "2026-08-22",
    durationMonths: 48,
    interestRate: null,
    status: "Rejected",
  },
];

const formatMoney = (amount) => {
  if (amount === null || amount === undefined || amount === "") {
    return "—";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(parsedDate);
};

const formatRate = (rate, status) => {
  if (rate === null || rate === undefined || rate === "") {
    return "—";
  }

  const suffix = status === "Pending" ? "% est." : "%";

  return `${Number(rate).toFixed(2)}${suffix}`;
};

const normalizeApplication = (application) => {
  const rawStatus = String(application.status || "Pending")
    .trim()
    .toLowerCase();

  const status =
    rawStatus === "approved"
      ? "Approved"
      : rawStatus === "rejected"
        ? "Rejected"
        : "Pending";

  return {
    id: application.id || application.loanId || "N/A",

    loanType:
      application.loanType ||
      application.type ||
      "Loan",

    requestedAmount: Number(
      application.requestedAmount ??
      application.loanAmount ??
      0
    ),

    applicationDate:
      application.applicationDate ||
      application.createdAt ||
      "",

    durationMonths: Number(
      application.durationMonths ??
      application.duration ??
      0
    ),

    interestRate:
      application.interestRate === null ||
      application.interestRate === undefined
        ? null
        : Number(application.interestRate),

    status,

    approvedAmount:
      application.approvedAmount !== undefined
        ? Number(application.approvedAmount)
        : Number(application.requestedAmount || application.loanAmount || 0),

    approvedDate: application.approvedDate || "",

    repaymentStart: application.repaymentStart || "",

    monthlyInstallment:
      application.monthlyInstallment !== undefined
        ? Number(application.monthlyInstallment)
        : null,

    totalInterest:
      application.totalInterest !== undefined
        ? Number(application.totalInterest)
        : null,

    totalRepayment:
      application.totalRepayment !== undefined
        ? Number(application.totalRepayment)
        : null,

    remainingBalance:
      application.remainingBalance !== undefined
        ? Number(application.remainingBalance)
        : null,
  };
};

function MyLoans({ onNewApplication, onViewPayments }) {
  const [applications, setApplications] = useState(
    DEMO_APPLICATIONS
  );

  const [selectedLoanId, setSelectedLoanId] = useState("LN-10482");

  const [isLoading, setIsLoading] = useState(false);

  const [apiError, setApiError] = useState("");

  // Get loan applications from the backend when the API URL is available.

  useEffect(() => {
    if (!API_ENDPOINTS.myLoans) {
      return;
    }

    const controller = new AbortController();

    const fetchMyLoans = async () => {
      try {
        setIsLoading(true);
        setApiError("");

        const endpoint = API_ENDPOINTS.myLoans.startsWith("http")
          ? API_ENDPOINTS.myLoans
          : `${API_BASE_URL}${API_ENDPOINTS.myLoans}`;

        const token =
          localStorage.getItem("token") ||
          sessionStorage.getItem("token");

        const headers = {};

        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(endpoint, {
          method: "GET",
          headers,
          signal: controller.signal,
        });

        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(
            responseData.message || "Could not load loan applications."
          );
        }

        const loanList = Array.isArray(responseData)
          ? responseData
          : responseData.applications ||
            responseData.loans ||
            responseData.data?.applications ||
            responseData.data?.loans ||
            responseData.data;

        if (!Array.isArray(loanList)) {
          throw new Error(
            "Unexpected API response. Please check the backend response format."
          );
        }

        const normalizedLoans = loanList.map(normalizeApplication);

        setApplications(normalizedLoans);

        setSelectedLoanId(
          normalizedLoans.find((loan) => loan.status === "Approved")?.id ||
          normalizedLoans[0]?.id ||
          ""
        );

      } catch (error) {
        if (error.name !== "AbortError") {
          setApiError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchMyLoans();

    return () => controller.abort();
  }, []);

  // Selected loan details.

  const selectedLoan = applications.find(
    (loan) => loan.id === selectedLoanId
  );

  // Dashboard statistics.

  const totalApplications = applications.length;

  const pendingApplications = applications.filter(
    (loan) => loan.status === "Pending"
  ).length;

  const approvedLoans = applications.filter(
    (loan) => loan.status === "Approved"
  ).length;

  const rejectedApplications = applications.filter(
    (loan) => loan.status === "Rejected"
  ).length;

  const handleViewDetails = (loan) => {
    setSelectedLoanId(loan.id);
  };

  return (
    <div className="my-loans-page">

      {/* Page Banner */}

      <section className="my-loans-banner">

        <div className="my-loans-banner-content">

          <span className="my-loans-eyebrow">
            LOAN CENTER / TRACK
          </span>

          <h1>My Loans</h1>

          <p>
            Track applications, review decisions, and manage
            your approved loans in one place.
          </p>

        </div>

        <div className="my-loans-banner-decoration"></div>

      </section>

      {/* API Status */}

      {apiError && (
        <div className="my-loans-api-message error" role="alert">
          Could not load live loan applications: {apiError}
          <p>Currently displaying available demo data.</p>
        </div>
      )}

      {/* Statistics Cards */}

      <section className="loan-statistics-grid">

        <div className="loan-stat-card">
          <span>Total loan applications</span>
          <strong>{totalApplications}</strong>
        </div>

        <div className="loan-stat-card pending-stat">
          <span>Pending applications</span>
          <strong>{pendingApplications}</strong>
        </div>

        <div className="loan-stat-card approved-stat">
          <span>Approved loans</span>
          <strong>{approvedLoans}</strong>
        </div>

        <div className="loan-stat-card rejected-stat">
          <span>Rejected applications</span>
          <strong>{rejectedApplications}</strong>
        </div>

      </section>

      {/* Loan Applications Table */}

      <section className="loan-applications-card">

        <div className="loan-applications-heading">

          <div>
            <h2>Loan applications</h2>
            <p>Review the current status of each request.</p>
          </div>

          <button
            type="button"
            className="new-application-button"
            onClick={onNewApplication}
          >
            <span>+</span>
            New application
          </button>

        </div>

        {isLoading && (
          <p className="loan-loading-message">
            Loading your loan applications...
          </p>
        )}

        <div className="applications-table-wrapper">

          <table className="applications-table">

            <thead>
              <tr>
                <th>Loan ID</th>
                <th>Loan type</th>
                <th>Requested amount</th>
                <th>Application date</th>
                <th>Duration</th>
                <th>Interest rate</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {applications.length > 0 ? (

                applications.map((loan) => (

                  <tr
                    key={loan.id}
                    className={
                      selectedLoanId === loan.id
                        ? "selected-application-row"
                        : ""
                    }
                  >

                    <td>
                      <strong>{loan.id}</strong>
                    </td>

                    <td>{loan.loanType}</td>

                    <td>
                      <strong>
                        {formatMoney(loan.requestedAmount)}
                      </strong>
                    </td>

                    <td>{formatDate(loan.applicationDate)}</td>

                    <td>{loan.durationMonths} months</td>

                    <td>{formatRate(loan.interestRate, loan.status)}</td>

                    <td>
                      <span
                        className={
                          `loan-status-badge ${loan.status.toLowerCase()}`
                        }
                      >
                        <span className="status-dot"></span>
                        {loan.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="view-loan-button"
                        onClick={() => handleViewDetails(loan)}
                      >
                        View Details
                        <span>›</span>
                      </button>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="8" className="no-loans-message">
                    You haven't submitted any loan applications yet.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Selected Loan Details */}

      {selectedLoan && (

        <section className="selected-loan-details-card">

          <div className="selected-loan-heading">

            <div>
              <h2>
                {selectedLoan.loanType} · {selectedLoan.id}
              </h2>

              <p>
                {selectedLoan.status === "Approved"
                  ? `Approved ${formatDate(selectedLoan.approvedDate)}. Your repayment plan is active.`
                  : selectedLoan.status === "Pending"
                    ? "Your application is awaiting a decision."
                    : "This application was not approved."}
              </p>
            </div>

            <span
              className={
                `loan-status-badge ${selectedLoan.status.toLowerCase()}`
              }
            >
              <span className="status-dot"></span>
              {selectedLoan.status}
            </span>

          </div>

          {selectedLoan.status === "Approved" ? (

            <>

              <div className="approved-loan-details-grid">

                <div>
                  <span>Approved loan amount</span>
                  <strong>
                    {formatMoney(selectedLoan.approvedAmount)}
                  </strong>
                </div>

                <div>
                  <span>Interest rate</span>
                  <strong>
                    {formatRate(selectedLoan.interestRate, "Approved")} APR
                  </strong>
                </div>

                <div>
                  <span>Loan duration</span>
                  <strong>{selectedLoan.durationMonths} months</strong>
                </div>

                <div>
                  <span>Monthly installment</span>
                  <strong>
                    {formatMoney(selectedLoan.monthlyInstallment)}
                  </strong>
                </div>

                <div>
                  <span>Repayment start</span>
                  <strong>
                    {formatDate(selectedLoan.repaymentStart)}
                  </strong>
                </div>

                <div>
                  <span>Total interest</span>
                  <strong>
                    {formatMoney(selectedLoan.totalInterest)}
                  </strong>
                </div>

                <div>
                  <span>Total repayment</span>
                  <strong>
                    {formatMoney(selectedLoan.totalRepayment)}
                  </strong>
                </div>

                <div>
                  <span>Remaining balance</span>
                  <strong>
                    {formatMoney(selectedLoan.remainingBalance)}
                  </strong>
                </div>

              </div>

              <button
                type="button"
                className="view-payment-details-button"
                onClick={onViewPayments}
              >
                View Payment Details
                <span>→</span>
              </button>

            </>

          ) : (

            <div className={`application-decision-message ${selectedLoan.status.toLowerCase()}`}>

              <div className="decision-message-icon">
                {selectedLoan.status === "Pending" ? "…" : "!"}
              </div>

              <div className="decision-message-content">

                <strong>
                  {selectedLoan.status === "Pending"
                    ? "Application under review"
                    : "Application rejected"}
                </strong>

                <p>
                  {selectedLoan.status === "Pending"
                    ? "Your loan application is still being reviewed. You can check this page for status updates."
                    : "This loan application was not approved. Contact customer support if you need more information."}
                </p>

              </div>

            </div>

          )}

        </section>

      )}

    </div>
  );
}

export default MyLoans;
