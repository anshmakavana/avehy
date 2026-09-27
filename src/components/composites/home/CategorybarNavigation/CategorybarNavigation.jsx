// CategorybarNavigation.jsx
import "./CategorybarNavigation.css";
import { NavLink } from "react-router-dom";

const categorybarNavigationData = [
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

const CategorybarNavigation = () => {
  return (
    <ul className="categorybar-navigation">
      {categorybarNavigationData.map((each) => (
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

export default CategorybarNavigation;
