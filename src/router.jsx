// router.jsx
import { Routes, Route } from "react-router-dom";

// layouts
import BuyerLayout from "@/components/layout/buyer/BuyerLayout";

// common pages
import Auth from "@/pages/common/Auth";
import Verification from "./pages/common/Verification";
import NotFound from "./pages/common/NotFound";

// buyer pages
import Home from "./pages/buyer/Home";
import Store from "./pages/buyer/Store";
import Category from "./pages/buyer/Category";
import Discover from "./pages/buyer/Discover";

// buyer standalone pages
import Wishlist from "./pages/buyer/Wishlist";
import Cart from "./pages/buyer/Cart";
import Profile from "./pages/buyer/Profile";

const AppRouter = () => (
  <Routes>
    <Route path="/auth" element={<Auth />} />
    <Route path="/verification" element={<Verification />} />
    <Route path="/wishlist" element={<Wishlist />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/profile" element={<Profile />} />

    <Route path="/" element={<BuyerLayout />}>
      <Route index element={<Home />} />
      <Route path="category/:categoryId" element={<Category />} />
      <Route path="discover/:discoverId" element={<Discover />} />
    </Route>

    <Route path="/store" element={<Store />} />

    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRouter;
