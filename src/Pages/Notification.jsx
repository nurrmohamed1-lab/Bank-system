
import { useState } from "react";
import "./Notification.css";

function Notification() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Your loan request is approved",
      description:
        "Your $25,000.00 personal loan has been approved by Jordan Lee.",
      reference: "REQ-2048 · Today, 12:05 PM",
      details:
        "Your personal loan request has been approved. You can review your request details in My Requests.",
      unread: true,
    },
    {
      id: 2,
      title: "Transfer successful",
      description: "$500.00 moved from Checking to Savings.",
      reference: "TXN-90483 · Today, 10:42 AM",
      details:
        "Your transfer has been completed successfully. The amount was moved from your Checking account to your Savings account.",
      unread: true,
    },
    {
      id: 3,
      title: "Payment received",
      description: "Your salary payment of $4,250.00 is available.",
      reference: "Today, 09:10 AM",
      details:
        "A salary payment has been received and is now available in your account.",
      unread: false,
    },
    {
      id: 4,
      title: "Request approved",
      description: "Your Growth Savings account is ready to use.",
      reference: "REQ-2043 · 12 Jun 2025",
      details:
        "Your request to open a Growth Savings account has been approved. Your account is ready to use.",
      unread: false,
    },
  ]);

  const [expandedId, setExpandedId] = useState(null);

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));

    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  return (
    <div className="notifications-page">
      <div className="notifications-heading">
        <div>
          <h1>Notifications</h1>
          <p>Updates that keep you one step ahead.</p>
        </div>

        <button
          className="mark-all-btn"
          onClick={markAllAsRead}
        >
          Mark all as read
        </button>
      </div>

      <div className="notifications-list">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`notification-card ${
              notification.unread ? "unread" : ""
            }`}
          >
            <div className="notification-content">
              <div className="notification-title-row">
                <h3>{notification.title}</h3>

                {notification.unread && (
                  <span className="unread-dot"></span>
                )}
              </div>

              <p className="notification-description">
                {notification.description}
              </p>

              <span className="notification-reference">
                {notification.reference}
              </span>

              {expandedId === notification.id && (
                <div className="notification-details">
                  {notification.details}
                </div>
              )}
            </div>

            <button
              className="view-details-btn"
              onClick={() => toggleDetails(notification.id)}
            >
              {expandedId === notification.id
                ? "Hide details ↑"
                : "View details →"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notification;
