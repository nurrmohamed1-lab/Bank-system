
import { useEffect, useState } from "react";
import "./Overview.css";

// =====================================
// API CONFIGURATION
// =====================================

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const API_ENDPOINTS = {
  overview: "/api/customer/overview",
};

// =====================================
// MOCK DATA (Temporary)
// =====================================

const mockOverview = {
  customerName: "Alex",
  greeting: "Good morning",
  date: "Monday, 16 June 2025",

  totalBalance: 24580.50,
  balanceChange: 12.8,

  income: 5250,
  expenses: 2380,

  currency: "USD",
  accountsCount: 2,

  cashFlow: [
    { day: "01 Jun", income: 32, expense: 18 },
    { day: "", income: 48, expense: 25 },
    { day: "", income: 38, expense: 20 },
    { day: "07 Jun", income: 55, expense: 28 },
    { day: "", income: 42, expense: 22 },
    { day: "", income: 65, expense: 35 },
    { day: "14 Jun", income: 52, expense: 30 },
    { day: "", income: 72, expense: 40 },
    { day: "", income: 64, expense: 35 },
    { day: "21 Jun", income: 82, expense: 48 },
    { day: "", income: 68, expense: 38 },
    { day: "", income: 90, expense: 55 },
  ],

  accounts: [
    {
      id: 1,
      name: "Everyday Checking",
      balance: 8430.50,
      lastFourDigits: "4821",
      description: "Available to spend",
    },
    {
      id: 2,
      name: "Growth Savings",
      balance: 16150.00,
      lastFourDigits: "1096",
      description: "3.25% annual yield",
    },
  ],

  requests: {
    inProgress: 3,
    awaitingDecision: 1,
  },

  transactions: [
    {
      id: 1,
      description: "Payroll · Acme Studio",
      date: "16 Jun 2025",
      amount: 4250,
      status: "Completed",
    },
    {
      id: 2,
      description: "Transfer to Savings",
      date: "15 Jun 2025",
      amount: -500,
      status: "Completed",
    },
    {
      id: 3,
      description: "Campus Bookstore",
      date: "14 Jun 2025",
      amount: -86.40,
      status: "Completed",
    },
    {
      id: 4,
      description: "Northside Market",
      date: "13 Jun 2025",
      amount: -52.30,
      status: "Completed",
    },
  ],
};

// =====================================
// API HELPER
// =====================================

function getAuthToken() {
  return localStorage.getItem("token");
}

async function fetchOverview() {
  if (!API_BASE_URL) {
    return mockOverview;
  }

  const token = getAuthToken();

  const response = await fetch(
    `${API_BASE_URL}${API_ENDPOINTS.overview}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load overview. Status: ${response.status}`
    );
  }

  const result = await response.json();

  // Supports both direct objects and { data: {...} }
  return result.data || result;
}

// =====================================
// FORMAT HELPER
// =====================================

function formatAmount(amount, currency = "USD") {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
}

// =====================================
// OVERVIEW COMPONENT
// =====================================

function Overview() {

  const [overview, setOverview] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // =====================================
  // LOAD OVERVIEW DATA
  // =====================================

  async function loadOverview() {
    setLoading(true);
    setError("");

    try {
      const data = await fetchOverview();

      setOverview(data);

    } catch (err) {
      setError(
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  // =====================================
  // LOADING STATE
  // =====================================

  if (loading) {
    return (
      <div className="customer-overview">
        <p>Loading your financial overview...</p>
      </div>
    );
  }

  // =====================================
  // ERROR STATE
  // =====================================

  if (error) {
    return (
      <div className="customer-overview">
        <div className="overview-error">
          <p>{error}</p>

          <button
            type="button"
            onClick={loadOverview}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!overview) return null;

  const currency = overview.currency || "USD";

  // =====================================
  // RENDER
  // =====================================

  return (
    <div className="customer-overview">

      {/* Welcome */}

      <section className="customer-heading">

        <div>
          <h1>
            {overview.greeting || "Good morning"},{" "}
            {overview.customerName}
          </h1>

          <p>
            Here's your financial picture for{" "}
            {overview.date}.
          </p>
        </div>
  
        {/* <button
          className="new-request-btn"
          type="button"
        >
          + New request
        </button> */}

      </section>

      {/* Balance and Cash Flow */}

      <section className="balance-cash-section">

        {/* Balance Card */}

        <div className="balance-card">

          <span className="balance-label">
            TOTAL AVAILABLE BALANCE
          </span>

          <h2>
            {formatAmount(
              overview.totalBalance,
              currency
            )}
          </h2>

          <p>
            ↑ {overview.balanceChange}% vs. last month
          </p>

          <div className="balance-bottom">

            <button type="button">
              Transfer money ↗
            </button>

            <span>
              {currency} · {overview.accountsCount} accounts
            </span>

          </div>

        </div>

        {/* Cash Flow */}

        <div className="cash-flow-card">

          <div className="cash-flow-heading">

            <div>
              <h3>Cash flow</h3>

              <p>
                Income{" "}
                {formatAmount(overview.income, currency)}
                &nbsp;&nbsp;
                Expenses{" "}
                {formatAmount(overview.expenses, currency)}
              </p>
            </div>

            <span>This month ⌄</span>

          </div>

          <div className="cash-chart">

            {(overview.cashFlow || []).map(
              (item, index) => (

                <div
                  className="cash-day"
                  key={index}
                >

                  <div className="cash-bars">

                    <div
                      className="income-bar"
                      style={{
                        height: `${item.income}%`,
                      }}
                    />

                    <div
                      className="expense-bar"
                      style={{
                        height: `${item.expense}%`,
                      }}
                    />

                  </div>

                  <span>{item.day}</span>

                </div>

              )
            )}

          </div>

        </div>

      </section>

      {/* Account Cards */}

      <section className="customer-account-cards">

        {(overview.accounts || []).map(
          (account) => (

            <div
              className="account-card"
              key={account.id}
            >

              <span>{account.name}</span>

              <h2>
                {formatAmount(
                  account.balance,
                  currency
                )}
              </h2>

              <small>
                •• {account.lastFourDigits} ·{" "}
                {account.description}
              </small>

            </div>

          )
        )}

        {/* Requests Card */}

        <div className="account-card">

          <span>Your requests</span>

          <h2>
            {overview.requests?.inProgress ?? 0} in progress
          </h2>

          <small>
            {overview.requests?.awaitingDecision ?? 0} awaiting a decision
          </small>

        </div>

      </section>

      {/* Recent Transactions */}

      <section className="recent-transactions">

        <div className="transactions-heading">

          <h3>Recent transactions</h3>

          <button type="button">
            View all →
          </button>

        </div>

        <div className="transactions-table-wrapper">

          <table className="transactions-table">

            <thead>
              <tr>
                <th>Transaction</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {(overview.transactions || []).length > 0 ? (

                overview.transactions.map(
                  (item) => (

                    <tr key={item.id}>

                      <td>{item.description}</td>

                      <td>{item.date}</td>

                      <td
                        className={
                          Number(item.amount) >= 0
                            ? "positive-amount"
                            : "negative-amount"
                        }
                      >
                        {Number(item.amount) > 0 ? "+" : ""}
                        {formatAmount(
                          item.amount,
                          currency
                        )}
                      </td>

                      <td>
                        <span className="completed-status">
                          {item.status}
                        </span>
                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>
                  <td colSpan="4">
                    No recent transactions.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Overview;
