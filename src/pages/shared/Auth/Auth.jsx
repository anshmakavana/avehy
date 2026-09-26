// Auth.jsx
import Logo from "@/components/composites/Logo";
import AuthForm from "@/components/composites/shared/AuthForm";
import "./Auth.css";

const Auth = () => {

  return (
    <div className="auth">
      <Logo className='logo-xl' alt='named-logo_black'/>
      
      <AuthForm/>
    </div>
  );
};

export default Auth;
