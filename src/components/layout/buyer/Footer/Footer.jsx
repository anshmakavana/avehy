// Footer.jsx
import "./Footer.css";
import FooterLinks from "../../../composites/FooterLinks";
import FooterLegal from "../../../composites/FooterLegal";

const Footer = () => (
  <div className="footer">
    <div className="footer_links">
      <FooterLinks />
    </div>
    <div className="footer-legal">
      <FooterLegal />
    </div>
  </div>
);

export default Footer;
