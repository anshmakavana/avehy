// FooterLinks.jsx
import "./FooterLinks.css";
import FooterLinksWrapper from "../FooterLinksWrapper";

const footerData = [
  {
    id: "careers",
    label: "Careers",
    links: [{ id: 1, value: "Openings" }],
  },
  {
    id: "business",
    label: "Business",
    links: [
      { id: 1, value: "Sell on Wannatie" },
      { id: 2, value: "Grow Your Brand" },
      { id: 3, value: "Become a Delivery Partner" },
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
      <li key={column.id}>
        <FooterLinksWrapper columnData={column} />
      </li>
    ))}
  </ul>
);

export default FooterLinks;
