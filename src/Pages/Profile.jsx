
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";
import Overview from "./Overview";
import Accounts from "./Accounts";
import TransferMoney from "./TransferMoney";
import MyRequests from "./MyRequests";
import Notification from "./Notification";
function Profile() {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("user");
  sessionStorage.removeItem("user");
  navigate("/");
};
  const [activePage, setActivePage] = useState("Overview");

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

  return (
    <div className="profile-layout">

      <aside className="sidebar">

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
              onClick={() => setActivePage(item.label)}
            >
              <span className="menu-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>
            </div>
          ))}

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

          <span>Personal / Customer profile</span>

          <div className="header-right">

            <div className="search-box">
              {/* <span>⌕</span>

              <input
                type="text"
                placeholder="Search workspace..."
              /> */}
            </div>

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
{activePage === "My requests" && <MyRequests/>}
{activePage ==="Notifications" && <Notification/>}
        </div>

      </main>

    </div>
  );
}

export default Profile;
