import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

function Login() {
  const [loginType, setLoginType] = useState("student"); // "student" | "admin"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setAdminData } = useAuth();
  
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  useEffect(() => {
    const type = searchParams.get("type");
    if (type === "admin") setLoginType("admin");
  }, [searchParams]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const response = await api.post("/auth/login", { 
        email: email.trim().toLowerCase(), 
        password 
      });
      setMessage(response.data.message);
      setOtpSent(true);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials.");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    try {
      const response = await api.post("/auth/verify-otp", {
        email: email.trim().toLowerCase(),
        otp: otp.trim()
      });

      const data = response.data;
      sessionStorage.setItem("jwtToken", data.token);

      if (data.role === "ROLE_ADMIN") {
        setAdminData({ email: data.email, role: "admin", name: data.name });
        navigate("/admin");
      } else {
        sessionStorage.setItem(
          "studentUser",
          JSON.stringify({ email: data.email, name: data.name })
        );
        navigate("/student");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP.");
    }
  };

  return (
    <div className="container auth-page">
      <h2>Login</h2>

      {!otpSent && (
        <div className="login-type-tabs">
          <button
            type="button"
            className={loginType === "student" ? "active" : ""}
            onClick={() => setLoginType("student")}
          >
            Student Login
          </button>
          <button
            type="button"
            className={loginType === "admin" ? "active" : ""}
            onClick={() => setLoginType("admin")}
          >
            Admin Login
          </button>
        </div>
      )}

      {!otpSent ? (
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="auth-error">{error}</p>}
          <button type="submit">Login</button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <p className="auth-message">{message}</p>
          <input
            type="text"
            placeholder="Enter OTP sent to your email"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          {error && <p className="auth-error">{error}</p>}
          <button type="submit">Verify OTP</button>
        </form>
      )}

      {!otpSent && loginType === "student" && (
        <p className="auth-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      )}
      <p className="auth-link">
        <Link to="/">Back to home</Link>
      </p>
    </div>
  );
}

export default Login;
