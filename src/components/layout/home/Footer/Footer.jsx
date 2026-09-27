// Footer.jsx
import "./Footer.css";
import FooterLinks from "@/components/composites/shared/FooterLinks";
import FooterLegal from "@/components/composites/shared/FooterLegal";

const Footer = () => (
  <div className="footer">
    <FooterLinks />
    <FooterLegal />
  </div>
);

export default Footer;
