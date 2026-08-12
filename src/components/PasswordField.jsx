import { useState } from "react";


export default function PasswordField({ id, name, label, placeholder, autoComplete, error, defaultValue }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          name={name || id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          defaultValue={defaultValue}
          autoComplete={autoComplete}
        />
        <button
          type="button"
          className="toggle-pw"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      <div className="field-error">{error}</div>
    </div>
  );
}
