import "./Header.css";
import Navbar from "@/components/composites/store/Navbar";
import StoreProductControlMob from "@/components/composites/store/StoreProductControlMob";

const Header = () => {
  return (
    <div className="header">
      <Navbar />
      <StoreProductControlMob />
    </div>
  );
};

export default Header;
