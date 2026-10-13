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
    <div>
      <Header />

      <main className="max-w-5xl m-auto py-2 px-4">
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
