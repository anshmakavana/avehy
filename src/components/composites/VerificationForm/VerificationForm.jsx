// VerificationForm.jsx
import { Link } from "react-router-dom";
import Button from "@/components/primitives/Button";
import InputGroup from "../InputGroup";
import "./VerificationForm.css";

const VerificationForm = ({ value, error, onChange, onSubmit }) => (
  <div className="verification-form">
    <h3>Verify your contact</h3>

    <p>
      A one time password sent to your provided contact ****@gmail.com{" "}
      <Link to="/auth" className="color-accent">
        Change
      </Link>
    </p>

    <InputGroup
      type="text"
      label="Enter otp"
      placeholder=""
      className="input-group_text"
      value={value}
      error={error}
      onChange={onChange}
    />

    <small>
      By verifying, you agree to wannatie's{" "}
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
      children="Verify"
      className="verification-form_submit-btn"
      onClick={onSubmit}
    />

    <hr />

    <small>© 2026 wannatie.com, Ltd. or its affiliates.</small>
  </div>
);

export default VerificationForm;
