// Auth.jsx
import NamedLogo from "@/components/composites/NamedLogo";
import AuthForm from "@/components/composites/AuthForm";
import useAuth from "@/hooks/shared/useAuth";
import "./Auth.css";

const Auth = () => {
  const { contact, error, handleChange, handleSubmit } = useAuth();

  return (
    <div className="auth">
      <NamedLogo />

      <AuthForm
        value={contact}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default Auth;
