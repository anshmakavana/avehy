// BuyerLayout.jsx
import "./BuyerLayout.css";
import Header from "../Header";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import Dropdown from "../../../composites/Dropdown";
import Overlay from "../../../composites/Overlay/Overlay";
import { Outlet } from "react-router-dom";

const BuyerLayout = () => {

  return (
    <div className="buyer-layout">
      <Header />

      <main className="buyer-layout_main">
        <Outlet />
      </main>

      <Footer />

      <Dropdown />

      <Sidebar />

      <Overlay/>
    </div>
  );
};

export default BuyerLayout;
