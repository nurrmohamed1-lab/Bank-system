
import { useEffect, useMemo, useState } from "react";
import "./Accounts.css";

// =====================================
// API CONFIGURATION
// =====================================

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const API_ENDPOINTS = {
  accounts: "/api/accounts",
  transactions: "/api/transactions",
};

// =====================================
// MOCK DATA (Temporary)
// =====================================

const mockAccounts = [
  {
    id: 1,
    name: "Everyday Checking",
    balance: 8430.5,
    lastFourDigits: "4821",
    status: "Active",
  },
  {
    id: 2,
    name: "Growth Savings",
    balance: 16150,
    lastFourDigits: "1096",
    status: "Active",
  },
];

const mockTransactions = [
  {
    id: 1,
    description: "Payroll - Acme Studio",
    reference: "TXN-90482",
    date: "2025-06-16",
    amount: 4250,
    status: "Completed",
    accountId: 1,
  },
  {
    id: 2,
    description: "Transfer to Savings",
    reference: "TXN-90481",
    date: "2025-06-15",
    amount: -500,
    status: "Completed",
    accountId: 1,
  },
  {
    id: 3,
    description: "Campus Bookstore",
    reference: "TXN-90480",
    date: "2025-06-14",
    amount: -86.4,
    status: "Completed",
    accountId: 1,
  },
  {
    id: 4,
    description: "Northside Market",
    reference: "TXN-90479",
    date: "2025-06-13",
    amount: -52.3,
    status: "Completed",
    accountId: 1,
  },
  {
    id: 5,
    description: "Streamline subscription",
    reference: "TXN-90478",
    date: "2025-06-12",
    amount: -12.99,
    status: "Completed",
    accountId: 2,
  },
];

// =====================================
// API HELPERS
// =====================================

function getAuthToken() {
  return localStorage.getItem("token");
}

async function apiRequest(endpoint) {
  const token = getAuthToken();

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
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
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

function extractList(response, key) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.[key])) return response[key];
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.[key])) {
    return response.data[key];
  }

  return [];
}

// =====================================
// FORMAT HELPERS
// =====================================

function formatAmount(amount) {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

function getMonthValue(date) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return `${parsedDate.getFullYear()}-${String(
    parsedDate.getMonth() + 1
  ).padStart(2, "0")}`;
}

// =====================================
// ACCOUNTS COMPONENT
// =====================================

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // =====================================
  // FETCH DATA
  // =====================================

  async function fetchData() {
    setLoading(true);
    setError("");

    try {
      // Use mock data until API URL is provided
      if (!API_BASE_URL) {
        setAccounts(mockAccounts);
        setTransactions(mockTransactions);
        return;
      }

      // Fetch real API data
      const [accountsResponse, transactionsResponse] =
        await Promise.all([
          apiRequest(API_ENDPOINTS.accounts),
          apiRequest(API_ENDPOINTS.transactions),
        ]);

      setAccounts(
        extractList(accountsResponse, "accounts")
      );

      setTransactions(
        extractList(transactionsResponse, "transactions")
      );
    } catch (err) {
      setError(
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  // =====================================
  // MONTH OPTIONS
  // =====================================

  const months = useMemo(() => {
    const uniqueMonths = [
      ...new Set(
        transactions.map((item) =>
          getMonthValue(item.date)
        )
      ),
    ].filter(Boolean);

    return uniqueMonths.sort().reverse();
  }, [transactions]);

  // =====================================
  // FILTER TRANSACTIONS
  // =====================================

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const description = String(
        item.description || ""
      ).toLowerCase();

      const reference = String(
        item.reference || ""
      ).toLowerCase();

      const query = search.toLowerCase();

      const matchesSearch =
        description.includes(query) ||
        reference.includes(query);

      const matchesAccount =
        selectedAccount === "all" ||
        String(item.accountId) === selectedAccount;

      const matchesMonth =
        selectedMonth === "all" ||
        getMonthValue(item.date) === selectedMonth;

      return (
        matchesSearch &&
        matchesAccount &&
        matchesMonth
      );
    });
  }, [
    transactions,
    search,
    selectedAccount,
    selectedMonth,
  ]);

  // =====================================
  // PAGINATION
  // =====================================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / itemsPerPage)
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const displayedTransactions =
    filteredTransactions.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedAccount, selectedMonth]);

  // =====================================
  // RENDER
  // =====================================

  return (
    <div className="accounts-page">

      {/* Heading */}

      <section className="accounts-heading">
        <div>
          <h1>Accounts &amp; transactions</h1>
          <p>
            A complete picture of where your money moves.
          </p>
        </div>
{/* 
        <button
          className="request-account-btn"
          type="button"
        >
          Request an account
        </button> */}
      </section>

      {/* Loading */}

      {loading && (
        <div className="accounts-message">
          Loading accounts and transactions...
        </div>
      )}

      {/* Error */}

      {!loading && error && (
        <div className="accounts-error">
          <p>{error}</p>

          <button
            type="button"
            onClick={fetchData}
          >
            Try again
          </button>
        </div>
      )}

      {/* Main Content */}

      {!loading && !error && (
        <>

          {/* Account Cards */}

          <section className="bank-accounts">

            {accounts.map((account, index) => (
              <div
                className={`bank-account-card ${
                  index === 0 ? "primary-account" : ""
                }`}
                key={account.id}
              >
                <span>{account.name}</span>

                <h2>
                  {formatAmount(account.balance)}
                </h2>

                <small>
                  •••• {account.lastFourDigits || "----"}
                  &nbsp; · &nbsp;
                  {account.status || "Active"}
                </small>
              </div>
            ))}

          </section>

          {/* Search and Filters */}

          <section className="transaction-filters">

            <label className="transaction-search">
              <span>Search transactions</span>

              <input
                type="text"
                placeholder="Search merchant or reference"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </label>

            <select
              value={selectedAccount}
              onChange={(e) =>
                setSelectedAccount(e.target.value)
              }
            >
              <option value="all">All accounts</option>

              {accounts.map((account) => (
                <option
                  key={account.id}
                  value={String(account.id)}
                >
                  {account.name}
                </option>
              ))}
            </select>

            <select
              value={selectedMonth}
              onChange={(e) =>
                setSelectedMonth(e.target.value)
              }
            >
              <option value="all">All months</option>

              {months.map((month) => (
                <option key={month} value={month}>
                  {new Date(`${month}-02`).toLocaleDateString(
                    "en-US",
                    {
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </option>
              ))}
            </select>

          </section>

          {/* Transaction History */}

          <section className="transaction-history">

            <div className="transaction-history-heading">
              <h3>Transaction history ↓</h3>

              <button type="button">
                View all →
              </button>
            </div>

            <div className="accounts-table-wrapper">

              <table className="accounts-table">

                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Reference</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {displayedTransactions.length > 0 ? (
                    displayedTransactions.map((item) => (
                      <tr key={item.id ?? item.reference}>

                        <td>{item.description}</td>

                        <td>{item.reference}</td>

                        <td>
                          {item.date
                            ? new Date(
                                item.date
                              ).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "—"}
                        </td>

                        <td
                          className={
                            Number(item.amount) > 0
                              ? "account-positive"
                              : "account-negative"
                          }
                        >
                          {formatAmount(item.amount)}
                        </td>

                        <td>
                          <span className="account-status">
                            {item.status || "Unknown"}
                          </span>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="no-transactions"
                      >
                        No transactions found.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            {/* Pagination */}

            <div className="accounts-pagination">

              <span>
                Showing{" "}
                {filteredTransactions.length === 0
                  ? 0
                  : startIndex + 1}
                {"–"}
                {Math.min(
                  startIndex + itemsPerPage,
                  filteredTransactions.length
                )}
                {" of "}
                {filteredTransactions.length} transactions
              </span>

              <div>
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => page - 1)
                  }
                >
                  ‹
                </button>

                <button className="current-page">
                  {currentPage}
                </button>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) => page + 1)
                  }
                >
                  ›
                </button>
              </div>

            </div>

          </section>

        </>
      )}

    </div>
  );
}

export default Accounts;
