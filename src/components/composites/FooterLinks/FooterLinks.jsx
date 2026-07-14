// FooterLinks.jsx
import "./FooterLinks.css";
import FooterLinksWrapper from "../FooterLinksWrapper";

const footerData = [
  {
    id: "careers",
    label: "Careers",
    links: [
      { id: 1, value: "Our Culture" },
      { id: 2, value: "Benefits & Perks" },
      { id: 3, value: "Internship" },
      { id: 4, value: "Openings" },
    ],
  },
  {
    id: "business",
    label: "Business",
    links: [
      { id: 1, value: "Sell on Wannatie" },
      { id: 2, value: "Delivery Partner" },
      { id: 3, value: "Affiliate Program" },
      { id: 4, value: "Professional Program" },
    ],
  },
  {
    id: "social",
    label: "Social",
    links: [
      { id: 1, value: "Instagram" },
      { id: 2, value: "Facebook" },
      { id: 4, value: "Linkedin" },
      { id: 5, value: "Youtube" },
    ],
  },
  {
    id: "support",
    label: "Support",
    links: [
      { id: 1, value: "My Account" },
      { id: 2, value: "FAQs" },
      { id: 3, value: "Shipping & Returns" },
      { id: 4, value: "Bulk Orders" },
    ],
  },
];

const FooterLinks = () => (
  <ul className="footer-links">
    {footerData.map((column) => (
      <FooterLinksWrapper key={column.id} columnData={column} />
    ))}
  </ul>
);

export default FooterLinks;
