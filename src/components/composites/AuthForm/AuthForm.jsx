// AuthForm.jsx
import Button from "@/components/primitives/Button";
import InputGroup from "../InputGroup";
import "./AuthForm.css";

const AuthForm = ({ value, error, onChange, onSubmit }) => (
  <div className="auth-form">
    <h3>Log in or create account</h3>

    <p>For a better experience, log in or create an account.</p>

    <InputGroup
      type="text"
      label="Enter mobile number or email"
      placeholder=""
      className="input-group_text"
      value={value}
      error={error}
      onChange={onChange}
    />

    <small>
      By continuing, you agree to wannatie's{" "}
      <a href="" className="color-accent">
        Terms of Use
      </a>{" "}
      &{" "}
      <a href="" className="color-accent">
        Privacy Policy
      </a>
      .
    </small>

    <Button
      children="Continue"
      className="auth-form_submit-btn"
      onClick={onSubmit}
    />

    <hr />

    <small>© 2026 wannatie.com, Ltd. or its affiliates.</small>
  </div>
);

export default AuthForm;
