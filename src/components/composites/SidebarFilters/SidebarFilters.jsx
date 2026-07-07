// SidebarFilters.jsx
import "./SidebarFilters.css";
import SidebarFiltersWrapper from "../SidebarFiltersWrapper";

const sidebarData = [
  {
    id: "areas",
    label: "Shop by areas",
    filters: [
      { id: 1, value: "Bedroom" },
      { id: 2, value: "Kitchen" },
      { id: 3, value: "Office" },
      { id: 4, value: "Garage" },
    ],
  },
  {
    id: "categories",
    label: "Shop by categories",
    filters: [
      { id: 1, value: "Bed" },
      { id: 2, value: "Table" },
      { id: 3, value: "Sofa" },
      { id: 4, value: "Wardrobe" },
      { id: 5, value: "Chair" },
    ],
  },
  {
    id: "prices",
    label: "Set price ranges",
    filters: [
      { id: 1, value: "0 - 499" },
      { id: 2, value: "500 - 999" },
      { id: 3, value: "1000 - 1999" },
      { id: 4, value: "2000 - 3999" },
      { id: 5, value: "Above 4000" },
    ],
  },
  {
    id: "colors",
    label: "Filter by colors",
    filters: [
      { id: 1, value: "Red" },
      { id: 2, value: "Blue" },
      { id: 3, value: "Green" },
      { id: 4, value: "Yellow" },
      { id: 5, value: "Black" },
    ],
  },
  {
    id: "materials",
    label: "Filter by materials",
    filters: [
      { id: 1, value: "Wood" },
      { id: 2, value: "Iron" },
      { id: 3, value: "Steel" },
      { id: 4, value: "Fiber" },
      { id: 5, value: "Stone" },
    ],
  },
];

const SidebarFilters = () => (
  <ul className="sidebar-filters">
    {sidebarData.map((each) => (
      <SidebarFiltersWrapper key={each.id} columnData={each}/>
    ))}
  </ul>
);

export default SidebarFilters;
