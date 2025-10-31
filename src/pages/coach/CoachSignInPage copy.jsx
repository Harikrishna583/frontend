import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import "bootstrap/dist/css/bootstrap.min.css";

const CoachSignInPage = () => {
  const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${REACT_APP_API_URL}/api/coach/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("data :::", data);
        const  safeUser  = data.user;
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(safeUser));
        navigate("/coach-dashboard");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Left Side Image */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="https://www.alphacoach.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fhome-banner3Mobile.d10a9047.jpg&w=1920&q=75"
            alt="Coach"
            className="img-fluid h-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Right Side Login Form */}
        <div className="col-md-6 d-flex align-items-center justify-content-center">
          <div className="w-75" style={{ maxWidth: "400px" }}>
            <div className="text-center mb-4">
              <Link to="/">
                <img
                  src="/assets/images/logo-light.png"
                  alt="Logo"
                  style={{ maxWidth: "200px" }}
                />
              </Link>
             <h4 className="mt-4">Coach Login</h4>
              <p className="text-muted">Welcome back! Please enter your details.</p>
            </div>

            <form onSubmit={handleSubmit}>
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="mb-3 position-relative">
                <span className="position-absolute top-50 translate-middle-y ms-2">
                  <Icon icon="mage:email" />
                </span>
                <input
                  type="email"
                  className="form-control ps-5"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3 position-relative">
                <span className="position-absolute top-50 translate-middle-y ms-2">
                  <Icon icon="solar:lock-password-outline" />
                </span>
                <input
                  type="password"
                  className="form-control ps-5"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex justify-content-between mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="remember"
                  />
                  <label className="form-check-label" htmlFor="remember">
                    Remember me
                  </label>
                </div>
                <Link to="#" className="text-primary">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

             
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachSignInPage;

