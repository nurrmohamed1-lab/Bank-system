
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

import Overview from "./Overview";
import Accounts from "./Accounts";
import TransferMoney from "./TransferMoney";
import MyRequests from "./MyRequests";
import Notification from "./Notification";

import ApplyForLoan from "./ApplyForLoan";
import MyLoans from "./MyLoans";
import LoanPayments from "./LoanPayments.jsx";

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    navigate("/");
  };

  const [activePage, setActivePage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loansOpen, setLoansOpen] = useState(false);

  // Get logged-in user
  const savedUser = JSON.parse(
    localStorage.getItem("user") ||
    sessionStorage.getItem("user") ||
    "null"
  );

  const userName =
    savedUser?.fullName ||
    savedUser?.name ||
    savedUser?.username ||
    "Customer";

  const menuItems = [
    { icon: "⌂", label: "Overview" },
    { icon: "▤", label: "Accounts & activity" },
    { icon: "⇄", label: "Transfer money" },
    { icon: "▧", label: "My requests" },
    { icon: "♧", label: "Notifications" },
  ];

  const loanItems = [
    { icon: "+", label: "Apply for a Loan" },
    { icon: "▤", label: "My Loans" },
    { icon: "↗", label: "Loan Payments" },
  ];

  const handleLoanPage = (page) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <div className="profile-layout">

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      <aside className={`sidebar ${menuOpen ? "mobile-open" : ""}`}>

        <div className="logo">
          <h2>RSW</h2>
          <span>B A N K</span>
        </div>

        <div className="bank-type">
          PERSONAL BANKING
        </div>

        <p className="menu-title">WORKSPACE</p>

        <nav className="sidebar-menu">

          {menuItems.map((item) => (
            <div
              key={item.label}
              className={
                "menu-item " +
                (activePage === item.label ? "active" : "")
              }
              onClick={() => {
                setActivePage(item.label);
                setMenuOpen(false);
              }}
            >
              <span className="menu-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>
            </div>
          ))}

          {/* Loans Dropdown */}

          <div className="loans-menu">

            <div
              className={
                "menu-item loans-main " +
                (
                  loansOpen ||
                  loanItems.some(item => item.label === activePage)
                    ? "active"
                    : ""
                )
              }
              onClick={() => setLoansOpen(!loansOpen)}
            >
              <span className="menu-icon">♧</span>

              <span>Loans</span>

              <span className="loans-arrow">
                {loansOpen ? "⌃" : "⌄"}
              </span>
            </div>

            {loansOpen && (
              <div className="loans-submenu">

                {loanItems.map((item) => (
                  <div
                    key={item.label}
                    className={
                      "submenu-item " +
                      (activePage === item.label ? "selected" : "")
                    }
                    onClick={() => handleLoanPage(item.label)}
                  >
                    <span className="submenu-icon">
                      {item.icon}
                    </span>

                    <span>{item.label}</span>
                  </div>
                ))}

              </div>
            )}

          </div>

        </nav>

        <div className="sidebar-bottom">

          <div className="help-card">
            <h4>Here to help</h4>
            <p>Support, when you need it.</p>
            <span>Contact support ↗</span>
          </div>

          <div className="sign-out" onClick={handleLogout}>
            <span>⇥</span>
            Sign out
          </div>

        </div>

      </aside>

      {/* Main Content */}

      <main className="profile-main">

        <header className="top-header">

          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <span>Personal / Customer profile</span>

          <div className="header-right">

            <span className="notification">♧</span>

            <div className="user-info">
              <strong>{userName}</strong>
              <small>Personal account</small>
            </div>

          </div>

        </header>

        {/* Dynamic Content */}

        <div className="page-content">

          {activePage === "Overview" && <Overview />}

          {activePage === "Accounts & activity" && <Accounts />}

          {activePage === "Transfer money" && (
            <TransferMoney
              onBackToOverview={() => setActivePage("Overview")}
            />
          )}

          {activePage === "My requests" && <MyRequests />}

          {activePage === "Notifications" && <Notification />}

          {/* Loans Pages */}

          {activePage === "Apply for a Loan" && <ApplyForLoan />}

          {activePage === "My Loans" && <MyLoans />}

          {activePage === "Loan Payments" && <LoanPayments />}

        </div>

      </main>

    </div>
  );
}

export default Profile;
