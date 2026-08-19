import "./FooterInner.css";
import FooterLinks from "../FooterLinks";
import FooterLegal from "../FooterLegal";

const FooterInner = () => {
  return (
    <div className="footer-inner">
      <FooterLinks />
      <FooterLegal />
    </div>
  );
};

export default FooterInner;
