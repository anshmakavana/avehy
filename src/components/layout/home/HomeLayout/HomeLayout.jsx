// HomeLayout.jsx
import "./HomeLayout.css";
import Header from "../Header";
import Footer from "../Footer";
import Sidebar from "../Sidebar";
import Dropdown from "../../../composites/shared/Dropdown";
import Overlay from "../../../composites/shared/Overlay";
import { Outlet } from "react-router-dom";

const HomeLayout = () => {
  return (
    <div className="home-layout">
      <Header />

      <main className="home-layout_main">
        <Outlet />
      </main>

      <Footer />

      <Dropdown />

      <Sidebar />

      <Overlay />
    </div>
  );
};

export default HomeLayout;
