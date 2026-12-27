
import React, { useState } from "react";
import "./ForgetPassword.css";
import { Link } from "react-router-dom";

const API = {
  forgotPassword: "YOUR_FORGOT_PASSWORD_API_URL",
  verifyCode: "YOUR_VERIFY_CODE_API_URL",
  resetPassword: "YOUR_RESET_PASSWORD_API_URL",
};

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(API.forgotPassword, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setMessage(data.message || "Reset code sent successfully.");
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(API.verifyCode, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid verification code.");
      }

      setMessage(data.message || "Code verified successfully.");
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API.resetPassword, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code,
          newPassword: password,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setMessage(data.message || "Password reset successfully!");
      setStep(4);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">

      <div className="forgot-right">
        <div className="forgot-card">
          {step === 1 && (
            <>
              <h2>Forgot Password?</h2>
              <p className="subtitle">
                Don't worry! Enter your registered email address
                and we'll send you a reset code.
              </p>

              <form onSubmit={handleForgotPassword}>
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <button disabled={loading}>
                  {loading ? "Sending..." : "Send Reset Code"}
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <h2>Verify Your Email</h2>
              <p className="subtitle">
                Enter the verification code sent to {email}.
              </p>

              <form onSubmit={handleVerifyCode}>
                <label>Verification Code</label>
                <input
                  type="text"
                  placeholder="Enter verification code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                />

                <button disabled={loading}>
                  {loading ? "Verifying..." : "Verify Code"}
                </button>
              </form>
            </>
          )}

          {step === 3 && (
            <>
              <h2>Create New Password</h2>
              <p className="subtitle">
                Choose a strong password for your account.
              </p>

              <form onSubmit={handleResetPassword}>
                <label>New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                />

                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <button disabled={loading}>
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </>
          )}

          {step === 4 && (
            <div className="success-state">
              <div className="success-icon">✓</div>
              <h2>Password Reset!</h2>
              <p className="subtitle">
                Your password has been changed successfully.
                You can now log in with your new password.
              </p>
              <button onClick={() => window.location.href = "/login"}>
                Back to Login
              </button>
            </div>
          )}

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          {step > 1 && step < 4 && (
            <button
              className="back-step"
              type="button"
              onClick={() => {
                setStep(step - 1);
                setError("");
                setMessage("");
              }}
            >
              ← Back
            </button>
          )}

          {step < 4 && (
            <div className="login-link">
              Remember your password?  <Link to="/">Sign In</Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
