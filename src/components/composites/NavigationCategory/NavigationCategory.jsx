// FilterbarNavigation.jsx
import "./NavigationCategory.css";
import { NavLink } from "react-router-dom";

const navigationCategoryData = [
  { id: "wall-decor", label: "Wall Decor" },
  { id: "vases-planters", label: "Vases & Planters" },
  { id: "lighting", label: "Home Lighting" },
  { id: "accent-furniture", label: "Accent Furniture" },
  { id: "rugs-textiles", label: "Rugs & Textiles" },
  { id: "mirrors", label: "Mirrors" },
  { id: "candles-scents", label: "Candles & Scents" },
  { id: "tabletop-decor", label: "Tabletop & Accents" },
  { id: "sale", label: "Sale & Clearance" },
];

const NavigationCategory = () => {
  return (
    <ul className="navigation-category">
      {navigationCategoryData.map((each) => (
        <li key={each.id}>
          <NavLink
            to={`/category/${each.id}`}
            className={({ isActive }) => (isActive ? "is-active" : "")}
          >
            {each.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NavigationCategory;
