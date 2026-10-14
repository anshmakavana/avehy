// router.jsx
import { Routes, Route } from "react-router-dom";
import useScrollToTop from "@/hooks/shared/useScrollToTop";

// layouts
import HomeLayout from "@/components/layout/home/HomeLayout";
import StoreLayout from "@/components/layout/store/StoreLayout";

// shared pages
import Auth from "@/pages/shared/Auth";
import Verification from "@/pages/shared/Verification";
import NotFound from "@/pages/shared/NotFound";

// buyer pages
import Home from "@/pages/home/Index";
import Category from "@/pages/home/Category";
import Discover from "@/pages/home/Discover";
import Store from "@/pages/store/Store";
import Product from "@/pages/store/Product";
import Wishlist from "@/pages/store/Wishlist";
import Cart from "@/pages/store/Cart";
import Profile from "@/pages/store/Profile";

const AppRouter = () => {
  useScrollToTop();

  return (
    <Routes>
      <Route path="/auth" element={<Auth />} />
      <Route path="/verification" element={<Verification />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/profile" element={<Profile />} />

      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Home />} />
        <Route path="category/:categoryId" element={<Category />} />
        <Route path="discover/:discoverId" element={<Discover />} />
      </Route>

      <Route path="/store" element={<StoreLayout />}>
        <Route index element={<Store />} />
        <Route path="product/:productId" element={<Product />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRouter;
