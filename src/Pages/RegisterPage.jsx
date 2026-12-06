
import { useState } from "react";
import "./RegisterPage.css";
import { Link, useNavigate } from "react-router-dom";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!agreed) {
      alert("Please agree to the Terms of Service.");
      return;
    }

    setLoading(true);

    try {
      // TODO: Connect with Backend Register API here.
      // Add API endpoint and request format when received.

      /*
      const response = await fetch("API_ENDPOINT_HERE", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }
      */

      // Temporary demo registration
      alert("Account created successfully! Please sign in.");

      navigate("/");

    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Left Section */}
      <section className="brand-section">

        <div className="brand-logo">
          RSW / BANK
        </div>

        <div className="brand-content">
          <h1>
            A clearer view.
            <br />
            A brighter financial
            <br />
            future.
          </h1>

          <p>
            Everyday banking, thoughtfully connected.
            <br />
            Your accounts, your ambitions, your next chapter.
          </p>

          <div className="balance-card">
            <span className="balance-label">
              TOTAL AVAILABLE BALANCE
            </span>

            <h2>$24,580.50</h2>

            <div className="account-details">
              <span>Checking •• 4821</span>
              <span>Savings •• 1096</span>
            </div>
          </div>
        </div>
      </section>

      {/* Right Section */}
      <section className="form-section">

        <div className="form-container">

          <div className="form-heading">
            <h2>Create your account</h2>
            <p>Start your RSW banking journey.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label htmlFor="fullName">Full legal name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Alex Morgan"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="alex.morgan@example.test"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={8}
              />
            </div>

            <div className="input-group">
              <label htmlFor="confirmPassword">
                Confirm password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength={8}
              />
            </div>

            <div className="terms">
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />

              <label htmlFor="terms">
                I agree to the Terms of Service and Privacy Policy.
              </label>
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account →"}
            </button>

          </form>

          <p className="login-link">
            Already have an account? <Link to="/">Sign in</Link>
          </p>

        </div>

        <div className="form-footer">
          © 2025 RSW Bank
        </div>

      </section>

    </div>
  );
}

export default RegisterPage;
