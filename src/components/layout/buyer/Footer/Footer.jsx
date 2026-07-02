// Footer.jsx
import "./Footer.css";
import NamedLogo from '@/components/composites/NamedLogo'
import FooterLinks from "../../../composites/FooterLinks";
import FooterLegal from "../../../composites/FooterLegal";

const Footer = () => (
  <div className="footer">
    <FooterLinks />
    <FooterLegal/>
  </div>
);

export default Footer;
