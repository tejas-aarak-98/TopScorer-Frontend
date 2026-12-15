import './style.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();

  const [allValues, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // STEP 1: Signup API
  const signup = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setMessage("");

    if (allValues.password !== allValues.confirmPassword) {
      setErrorMsg("Passwords do not match");
      return;
    }

    const api = "https://topscorer-backend-production.up.railway.app/topscorer/signup";
    

    const userDetails = {
      name: allValues.name,
      email: allValues.email,
      password: allValues.password
    };

    try {
      setLoading(true);

      const response = await fetch(api, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userDetails)
      });

      const data = await response.text();

      if (response.ok) {
        setShowOtp(true);
        setMessage("OTP sent successfully! Please check your email.");
      } else {
        setErrorMsg(data || "Signup failed");
      }

    } catch (error) {
      setErrorMsg("Unable to connect to server. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP API
  const verifyOtp = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setMessage("");

    const api = "https://topscorer-backend-production.up.railway.app/topscorer/verify-otp";

    try {
      setLoading(true);

      const response = await fetch(api, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: allValues.email,
          otp: otp
        })
      });

      const data = await response.text();

      if (response.ok) {
        alert("Email verified successfully! Your account has been created.");
        navigate("/login");
      } else {
        setErrorMsg(data || "Invalid or expired OTP");
      }

    } catch (error) {
      setErrorMsg("Unable to connect to server. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Resend OTP API
  const resendOtp = async () => {
    setErrorMsg("");
    setMessage("");

    const api = `https://topscorer-backend-production.up.railway.app/topscorer/resend-otp?email=${encodeURIComponent(allValues.email)}`;

    try {
      setLoading(true);

      const response = await fetch(api, {
        method: "POST"
      });

      const data = await response.text();

      if (response.ok) {
        setMessage(data || "New OTP sent successfully!");
      } else {
        setErrorMsg(data || "Unable to resend OTP");
      }

    } catch (error) {
      setErrorMsg("Unable to connect to server. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">

        {!showOtp ? (
          <>
            <h2 className="signup-title">Create Account 🚀</h2>

            <p className="signup-subtitle">
              Join TopScorer and start your journey
            </p>

            <form className="signup-form" onSubmit={signup}>

              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  value={allValues.name}
                  onChange={(e) =>
                    setValues({ ...allValues, name: e.target.value })
                  }
                />
              </div>

              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={allValues.email}
                  onChange={(e) =>
                    setValues({ ...allValues, email: e.target.value })
                  }
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Create password"
                  required
                  value={allValues.password}
                  onChange={(e) =>
                    setValues({ ...allValues, password: e.target.value })
                  }
                />
              </div>

              <div className="input-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm password"
                  required
                  value={allValues.confirmPassword}
                  onChange={(e) =>
                    setValues({ ...allValues, confirmPassword: e.target.value })
                  }
                />
              </div>

              <button className="signup-btn" disabled={loading}>
                {loading ? "Please wait..." : "Sign Up"}
              </button>

              <p className="extra-text">
                Already have an account?{" "}
                <Link to="/login" className="login-link">
                  Login
                </Link>
              </p>

            </form>
          </>
        ) : (
          <>
            <h2 className="signup-title">Verify Email 📩</h2>

            <p className="signup-subtitle">
              We have sent a 6-digit OTP to {allValues.email}
            </p>

            <form className="signup-form" onSubmit={verifyOtp}>

              <div className="input-group">
                <label>Enter OTP</label>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  maxLength="6"
                  pattern="[0-9]{6}"
                  required
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                />
              </div>

              <button className="signup-btn" disabled={loading}>
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

              <button
                type="button"
                className="signup-btn"
                disabled={loading}
                onClick={resendOtp}
              >
                Resend OTP
              </button>

            </form>
          </>
        )}

        {message && (
          <p style={{ color: "#86efac", marginTop: "15px", textAlign: "center" }}>
            {message}
          </p>
        )}

        {errorMsg && (
          <p style={{ color: "#f87171", marginTop: "15px", textAlign: "center" }}>
            {errorMsg}
          </p>
        )}

      </div>
    </div>
  );
};

export default SignIn;
