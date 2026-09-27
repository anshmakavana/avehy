import "./StoreLayout.css";
import { Outlet } from "react-router-dom";
import Header from "../Header";

const StoreLayout = () => {
  return (
    <div className="store-layout">
      <Header />

      <main className="store-layout_main">
        <Outlet />
      </main>
    </div>
  );
};

export default StoreLayout;
