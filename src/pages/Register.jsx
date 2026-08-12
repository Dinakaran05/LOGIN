import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ConsolePanel from "../components/ConsolePanel";
import PasswordField from "../components/PasswordField";
import Banner from "../components/Banner";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(false);

  function validate({ name, email, password }) {
    const errs = {};
    if (name.trim().length < 2) errs.name = "Enter at least 2 characters.";
    if (!EMAIL_RE.test(email)) errs.email = "Enter a valid email.";
    if (password.length < 8) errs.password = "At least 8 characters.";
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    
    const data = new FormData(formRef.current);
    const name = (data.get("name") || "").toString();
    const email = (data.get("email") || "").toString();
    const password = (data.get("password") || "").toString();

    const errs = validate({ name, email, password });
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      setBanner({ type: "error", message: "Please fix the highlighted fields below." });
      return;
    }
    setBanner(null);
    setLoading(true);

    try {
      await register({ name, email, password });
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
          {/* <h2>Create account</h2> */}
          {/* <p className="sub">Takes less than a minute.</p> */}

          {/* <Banner type={banner?.type} message={banner?.message} /> */}

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Enter Your Name" autoComplete="name" />
              <div className="field-error">{errors.name}</div>
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="Enter Your Email Address" autoComplete="email" />
              <div className="field-error">{errors.email}</div>
            </div>

            <PasswordField
              id="password"
              name="password"
              label="Password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              error={errors.password}
            />

            <button className="btn" type="submit" disabled={loading}>
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <div className="alt">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
    
  );
}
