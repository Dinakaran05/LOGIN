import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ConsolePanel from "../components/ConsolePanel";
import PasswordField from "../components/PasswordField";
import Banner from "../components/Banner";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(false);

  function validate({ email, password }) {
    const errs = {};
    if (!email.trim()) errs.email = "Email is required.";
    if (!password) errs.password = "Password is required.";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const data = new FormData(formRef.current);
    const email = (data.get("email") || "").toString();
    const password = (data.get("password") || "").toString();

    const errs = validate({ email, password });
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      setBanner({ type: "error", message: "Please fix the highlighted fields below." });
      return;
    }
    setBanner(null);
    setLoading(true);

    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch (err) {
      setBanner({ type: "error", message: err.message || "Something went wrong. Please try again." });
      setLoading(false);
    }
  }

  return (
    <div className="wrap">
      <div className="shell">
        <ConsolePanel />

        <div className="panel">
          {/* <h2>Sign in</h2> */}
          {/* <p className="sub">Enter your credentials to continue.</p> */}

          {/* <Banner type={banner?.type} message={banner?.message} /> */}

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="Enter Your Email Address" autoComplete="email" />
              <div className="field-error">{errors.email}</div>
            </div>

            <PasswordField
              id="password"
              name="password"
              label="Password"
              placeholder="Enter Your Password"
              autoComplete="current-password"
              error={errors.password}
            />

            <button className="btn" type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <div className="alt">
            No account yet? <Link to="/register">Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
