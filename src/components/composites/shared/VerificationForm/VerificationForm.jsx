import { Link } from "react-router-dom";
import Button from "@/components/primitives/Button";
import InputGroup from "../../InputGroup";
import useVerification from "@/hooks/shared/useVerification";
import { maskContact } from "@/utils/formatters";
import "./VerificationForm.css";

const VerificationForm = () => {
  const { otp, contact, error, loading, handleChange, handleSubmit } =
    useVerification();

  return (
    <form className="verification-form" onSubmit={handleSubmit}>
      <h3>Verify your contact</h3>

      <p>
        A one time password was sent to{" "}
        <strong>{maskContact(contact) || "your contact"}</strong>.{" "}
        <Link to="/auth" className="color-accent">
          Change
        </Link>
      </p>

      <InputGroup
        type="text"
        label="Enter OTP"
        placeholder=""
        className="input-group_text"
        value={otp}
        error={error}
        onChange={handleChange}
      />

      <small>
        By verifying, you agree to wannatie's{" "}
        <a href="#" className="color-accent">
          Terms of Use
        </a>{" "}
        &{" "}
        <a href="#" className="color-accent">
          Privacy Policy
        </a>
        .
      </small>

      <Button
        type="submit"
        className="verification-form_submit-btn"
        disabled={loading}
      >
        {loading ? "Verifying..." : "Verify"}
      </Button>

      <hr />

      <small>© 2026 wannatie.com, Ltd. or its affiliates.</small>
    </form>
  );
};

export default VerificationForm;
