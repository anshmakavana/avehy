// Verification.jsx
import Logo from "../../../components/composites/shared/Logo";
import VerificationForm from "@/components/composites/shared/VerificationForm";
import useVerification from "@/hooks/shared/useVerification";
import "./Verification.css";

const Verification = () => {
  const { otp, error, handleChange, handleSubmit } = useVerification();

  return (
    <div className="verification">
      <Logo className='logo-xl' alt='named-logo_black' />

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
