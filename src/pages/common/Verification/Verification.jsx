// Verification.jsx
import NamedLogo from "@/components/composites/NamedLogo";
import VerificationForm from "@/components/composites/VerificationForm";
import useVerification from "@/hooks/shared/useVerification";
import "./Verification.css";

const Verification = () => {
  const { otp, error, handleChange, handleSubmit } = useVerification();

  return (
    <div className="verification">
      <NamedLogo />

      <VerificationForm
        value={otp}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default Verification;
