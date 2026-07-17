// Auth.jsx
import Logo from "@/components/composites/Logo";
import AuthForm from "@/components/composites/AuthForm";
import useAuth from "@/hooks/shared/useAuth";
import "./Auth.css";

const Auth = () => {
  const { contact, error, handleChange, handleSubmit } = useAuth();

  return (
    <div className="auth">
      <Logo className='logo-xl' alt='named-logo_black'/>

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
