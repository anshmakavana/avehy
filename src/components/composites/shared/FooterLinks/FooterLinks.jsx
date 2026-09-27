// FooterLinks.jsx
import "./FooterLinks.css";
import FooterLinksGroup from "../FooterLinksGroup";
import { footerData } from "@/constants/navigations";

const FooterLinks = () => (
  <ul className="footer-links">
    {footerData.map((column) => (
      <FooterLinksGroup key={column.id} columnData={column} />
    ))}
  </ul>
);

export default FooterLinks;
