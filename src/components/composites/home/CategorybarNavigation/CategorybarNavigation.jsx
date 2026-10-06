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
    <ul className="flex gap-3 overflow-auto scrollbar-none">
      {categorybarNavigationData.map((each) => (
        <li key={each.id} className="flex shrink-0">
          <NavLink
            to={`/category/${each.id}`}
            className={({ isActive }) =>
              `py-1 px-2 border rounded-sm ${
                isActive
                  ? "border-border bg-secondary font-medium"
                  : "border-transparent hover:border-border"
              }`
            }
          >
            {each.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default CategorybarNavigation;
