// router.jsx
import { Routes, Route } from "react-router-dom";

// Layouts
import BuyerLayout from "@/components/layout/buyer/BuyerLayout";

// common pages
import Auth from "@/pages/common/Auth";
import Verification from "./pages/common/Verification";

// buyer pages
import Home from "@/pages/buyer/Home";
import Store from "@/pages/buyer/Store";
import About from "./pages/buyer/About";
import Contact from "./pages/buyer/Contact";
import Cart from "./pages/buyer/Cart";
import Profile from "./pages/buyer/Profile";

const AppRouter = () => (
  <Routes>
    <Route path="/auth" element={<Auth />} />
    <Route path="/verification" element={<Verification />} />

    <Route path="/" element={<BuyerLayout />}>
      <Route index element={<Home />} />
      <Route path="store" element={<Store/>} />
      {/* <Route path="/store" element={Store}>
        <Route index element={<StoreDefault />}></Route>
        <Route path="categories/:category" element={<StoreCategories />} />
        <Route path="categories/:category/areas/:area" element={<StoreAreasCategories />} />
      </Route> */}
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="cart" element={<Cart />} />
      <Route path="profile" element={<Profile />} />
    </Route>
  </Routes>
);

export default AppRouter;
