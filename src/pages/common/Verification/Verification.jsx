// Verification.jsx
import Logo from "@/components/composites/Logo";
import VerificationForm from "@/components/composites/VerificationForm";
import useVerification from "@/hooks/shared/useVerification";
import "./Verification.css";

const Verification = () => {
  const { otp, error, handleChange, handleSubmit } = useVerification();

  return (
    <div className="verification">
      <Logo className='named-logo-lg' alt='named-logo_dark' />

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
