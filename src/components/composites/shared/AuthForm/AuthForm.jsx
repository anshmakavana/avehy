// AuthForm.jsx
import Button from "@/components/primitives/Button";
import InputGroup from "../../InputGroup";
import useAuth from "@/hooks/shared/useAuth";
import "./AuthForm.css";

const AuthForm = () => {
  const { contact, error, loading, handleChange, handleSubmit } = useAuth();

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h3>Log in or create account</h3>

      <p>For a better experience, log in or create an account.</p>

      <InputGroup
        type="text"
        label="Enter mobile number or email"
        placeholder=""
        className="input-group_text"
        value={contact}
        error={error}
        onChange={handleChange}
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

      <Button type="submit" className="auth-form_submit-btn" disabled={loading}>
        {loading ? "Verifying..." : "Verify"}
      </Button>

      <hr />

      <small>© 2026 wannatie.com, Ltd. or its affiliates.</small>
    </form>
  );
};

export default AuthForm;
