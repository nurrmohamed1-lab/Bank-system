
import { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(true);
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
    setLoading(true);

    try {
      // TODO: Connect Login API when Backend is ready.

      // Temporary demo login
      const emailName = formData.email
        .split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

      const demoUser = {
        fullName: emailName || "Customer",
        email: formData.email,
      };

      // Save user information
      const storage = rememberMe ? localStorage : sessionStorage;

      // Clear old user data
      localStorage.removeItem("user");
      sessionStorage.removeItem("user");

      storage.setItem("user", JSON.stringify(demoUser));

      // Navigate to Profile
      navigate("/profile");

    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <section className="login-brand-section">

        <div className="login-brand-logo">
          RSW / BANK
        </div>

        <div className="login-brand-content">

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

          <div className="login-balance-card">

            <span className="login-balance-label">
              TOTAL AVAILABLE BALANCE
            </span>

            <h2>$24,580.50</h2>

            <div className="login-account-details">
              <span>Checking •• 4821</span>
              <span>Savings •• 1096</span>
            </div>

          </div>

        </div>
      </section>

      <section className="login-form-section">

        <div className="login-form-container">

          <div className="login-form-heading">
            <h2>Welcome back</h2>
            <p>Secure access to your financial world.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-input-group">
              <label htmlFor="loginEmail">
                Email address
              </label>

              <input
                type="email"
                id="loginEmail"
                name="email"
                placeholder="alex.morgan@example.test"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-input-group">
              <label htmlFor="loginPassword">
                Password
              </label>

              <input
                type="password"
                id="loginPassword"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-options">

              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span>Remember this device</span>
              </label>

              <Link to="/ForgetPassword"> Forgot password?</Link>
               
              

            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in →"}
            </button>

          </form>

          {/* <p className="login-register-link">
            New to RSW?
            <Link to="/register" className="register-link">
              Create an account
            </Link>
          </p> */}

        </div>

        <div className="login-form-footer">
          © 2025 RSW Bank
        </div>

      </section>

    </div>
  );
}

export default Login;
