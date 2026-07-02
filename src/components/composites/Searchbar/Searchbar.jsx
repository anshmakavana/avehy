// Searchbar.jsx
import "./Searchbar.css";
import Button from "@/components/primitives/Button";
import Image from "@/components/primitives/Image";
import searchIcon from "@/assets/icons/search_icon_white.svg";
import Input from "@/components/primitives/Input";

const Searchbar = () => (
  <div className="searchbar">
    <Input
      type="search"
      placeholder="Search wannatie.com"
      className="searchbar_input"
    />
    <Button className="searchbar_search-btn">
      <Image src={searchIcon} />
    </Button>
  </div>
);

export default Searchbar;
