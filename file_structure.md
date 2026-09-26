# React Workflow Reference

### Furniture Marketplace — Vite + React

---

## Project Structure

```
my-app/
├── public/
│
├── src/
│   ├── assets/
│   
│   ├── components/
│   │   ├── primitives/                     ← Universal atoms (Buttons, Inputs, Images)
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Button.css
│   │   │   │   └── index.js
│   │   │   ├── Input/
│   │   │   └── Image/
│   │   │
│   │   ├── composites/                     ← Molecules/organisms organized by domain
│   │   │   ├── shared/                     ← Cross-domain UI (ProductCard, PriceTag)
│   │   │   │   ├── ProductCard/
│   │   │   │   └── PriceTag/
│   │   │   │
│   │   │   ├── home/                       ← Home-specific components
│   │   │   │   └── Hero/                   ← (e.g., Hero.jsx, Hero.css)
│   │   │   │
│   │   │   ├── store/                      ← Store-specific components (no prefix needed!)
│   │   │   │   ├── Navbar/                 ← Clean name: Navbar instead of StoreNavbar
│   │   │   │   ├── SearchBar/
│   │   │   │   ├── CartItem/
│   │   │   │   ├── ReviewCard/
│   │   │   │   ├── FilterChip/
│   │   │   │   └── FilterSidebar/
│   │   │   │
│   │   │   ├── seller/                     ← Seller-specific components
│   │   │   │   └── ...
│   │   │   │
│   │   │   └── admin/                      ← Admin-specific components
│   │   │       └── ...
│   │   │
│   │   └── layout/                         ← Structural skeletons mapped by role
│   │       ├── home/
│   │       │   ├── Header.jsx
│   │       │   ├── Footer.jsx
│   │       │   └── HomeLayout.jsx
│   │       ├── store/
│   │       │   ├── Header.jsx              ← Distinct store header
│   │       │   ├── Sidebar.jsx
│   │       │   └── StoreLayout.jsx
│   │       ├── seller/
│   │       │   └── SellerLayout.jsx
│   │       └── admin/
│   │           └── AdminLayout.jsx
│   
│   ├── hooks/                              ← Role-isolated hooks
│   │   ├── shared/
│   │   │   ├── useAuth.js
│   │   │   ├── useToggle.js
│   │   │   └── useVerification.js
│   │   ├── store/
│   │   ├── seller/
│   │   └── admin/
│   
│   ├── pages/                              ← Role-isolated pages
│   │   ├── common/
│   │   │   ├── Auth/
│   │   │   ├── Verification/
│   │   │   └── NotFound/
│   │   ├── home/
│   │   ├── store/
│   │   ├── seller/
│   │   └── admin/
│   
│   ├── context/
│   │   ├── AppStateProvider.jsx
│   │   ├── index.js
│   │   └── UiContext.jsx
│   
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── orderService.js
│   │   └── uploadService.js
│   
│   ├── utils/
│   │   ├── formatters.js
│   │   └── validators.js
│   
│   ├── constants/
│   │   ├── navigations.js
│   │   ├── routes.js
│   │   ├── categories.js
│   │   └── config.js
│   
│   ├── styles/
│   │   ├── variables.css
│   │   ├── reset.css
│   │   ├── typography.css
│   │   ├── utilities.css
│   │   └── global.css
│   
│   ├── App.jsx
│   ├── main.jsx
│   └── router.jsx
│
├── .env
├── .env.example
├── vite.config.js
├── eslint.config.js
├── schema.sql
├── file_structure.md
├── README.md
├── index.html
└── package.json

```

my-app/
│
├── public/
│
├── src/ ← React frontend
│ ├── assets/
│ ├── components/
│ ├── hooks/
│ ├── pages/
│ ├── context/
│ ├── services/ ← frontend → backend API calls
│ ├── utils/
│ ├── constants/
│ ├── styles/
│ ├── App.jsx
│ ├── main.jsx
│ └── router.jsx
│
├── server/ ← Node/Express backend
│ ├── config/
│ ├── db/
│ ├── routes/
│ ├── controllers/
│ ├── services/
│ ├── middleware/
│ ├── validators/
│ ├── utils/
│ ├── app.js
│ └── server.js
│
├── .env
├── .env.example
├── vite.config.js
├── eslint.config.js
├── schema.sql
├── README.md
├── file_structure.md
├── index.html
└── package.json

---

## Layer Responsibilities

| Level | Folder                   | Rule                                           |
| ----- | ------------------------ | ---------------------------------------------- |
| 0     | `components/primitives/` | No dependencies. Raw HTML + base styles only   |
| 1     | `components/composites/` | Built on base only. No logic, no API calls     |
| 2     | `components/layout/`     | Static frame. Header + Footer/Sidebar + Outlet |
| 3     | `hooks/`                 | Logic only. No JSX, no styles                  |
| 4     | `pages/`                 | Body/content only. No Header, Footer, Sidebar  |

---

## Complete Example — Buyer's Products Page

### LEVEL 0 — Base modules (raw primitives)

```jsx
// components/base/Button/Button.jsx
const Button = ({ children, variant = "primary", onClick, ...props }) => (
  <button className={`btn btn-${variant}`} onClick={onClick} {...props}>
    {children}
  </button>
);

export default Button;
```

```jsx
// components/base/Input/Input.jsx
const Input = ({ value, onChange, placeholder, ...props }) => (
  <input
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="base-input"
    {...props}
  />
);

export default Input;
```

```jsx
// components/base/Text/Text.jsx
const Text = ({ children, size = "md", ...props }) => (
  <p className={`text text-${size}`} {...props}>
    {children}
  </p>
);

export default Text;
```

---

### LEVEL 1 — UI modules (built on base)

```jsx
// components/ui/SearchBar/SearchBar.jsx
import Input from "@/components/base/Input";
import Button from "@/components/base/Button";

const SearchBar = ({ value, onChange, onSearch }) => (
  <div className="search-bar">
    <Input
      value={value}
      onChange={onChange}
      placeholder="Search furniture..."
    />
    <Button variant="primary" onClick={onSearch}>
      Search
    </Button>
  </div>
);

export default SearchBar;
```

```jsx
// components/ui/ProductCard/ProductCard.jsx
import Image from "@/components/base/Image";
import Text from "@/components/base/Text";
import Button from "@/components/base/Button";
import Badge from "@/components/base/Badge";
import PriceTag from "@/components/ui/PriceTag";

const ProductCard = ({ product, onAddToCart, onWishlist }) => (
  <div className="product-card">
    <Image src={product.image} alt={product.name} />
    <Badge label={product.category} />
    <Text>{product.name}</Text>
    <PriceTag price={product.price} />
    <Button variant="primary" onClick={() => onAddToCart(product)}>
      Add to Cart
    </Button>
    <Button variant="ghost" onClick={() => onWishlist(product)}>
      ♡ Wishlist
    </Button>
  </div>
);

export default ProductCard;
```

---

### LEVEL 2 — Layout (permanent frame, never changes)

```jsx
// components/layout/buyer/BuyerLayout/BuyerLayout.jsx
import { Outlet } from "react-router-dom"; // ← from React Router, not created by us
import Header from "@/components/layout/buyer/Header";
import Footer from "@/components/layout/buyer/Footer";

const BuyerLayout = () => (
  <div className="buyer-app">
    <Header /> {/* always visible */}
    <main>
      <Outlet /> {/* ← only this swaps per route */}
    </main>
    <Footer /> {/* always visible */}
  </div>
);

export default BuyerLayout;
```

```jsx
// components/layout/buyer/Header/Header.jsx
import { Link } from "react-router-dom"; // ← triggers Outlet swap
import SearchBar from "@/components/ui/SearchBar";

const Header = () => (
  <header className="header">
    <Link to="/">MyFurniture</Link>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>{" "}
      {/* click → Outlet swaps to ProductsPage */}
      <Link to="/cart">Cart</Link>
      <Link to="/orders">Orders</Link>
    </nav>
  </header>
);

export default Header;
```

---

### LEVEL 3 — Hook (logic only, no JSX)

```jsx
// hooks/buyer/useProducts.js
import { useState, useEffect } from "react";
import { getProducts } from "@/services/productService";

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // fetch products on mount
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  // search handler
  const handleSearch = async () => {
    setLoading(true);
    const results = await getProducts({ search: query });
    setProducts(results);
    setLoading(false);
  };

  // cart handler
  const handleAddToCart = (product) => {
    // add to cart logic
  };

  // wishlist handler
  const handleWishlist = (product) => {
    // wishlist logic
  };

  // returns everything the page needs
  return {
    products,
    query,
    loading,
    setQuery,
    handleSearch,
    handleAddToCart,
    handleWishlist,
  };
};

export default useProducts;
```

---

### LEVEL 4 — Page (body/content only)

```jsx
// pages/buyer/Products/Products.jsx
import SearchBar from "@/components/ui/SearchBar";
import ProductCard from "@/components/ui/ProductCard";
import Spinner from "@/components/base/Spinner";
import useProducts from "@/hooks/buyer/useProducts";

// NO Header, NO Footer here — layout handles that
const ProductsPage = () => {
  const {
    products,
    query,
    loading,
    setQuery,
    handleSearch,
    handleAddToCart,
    handleWishlist,
  } = useProducts(); // ← plug in hook, zero logic in page

  if (loading) return <Spinner />;

  return (
    <div className="products-page">
      <SearchBar
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onSearch={handleSearch}
      />

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            onWishlist={handleWishlist}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
```

---

### Router — wires everything together

```jsx
// router.jsx
import { Routes, Route } from "react-router-dom";
import BuyerLayout from "@/components/layout/buyer/BuyerLayout";
import SellerLayout from "@/components/layout/seller/SellerLayout";
import AdminLayout from "@/components/layout/admin/AdminLayout";

// buyer pages
import HomePage from "@/pages/buyer/Home";
import ProductsPage from "@/pages/buyer/Products";
import CartPage from "@/pages/buyer/Cart";
import OrdersPage from "@/pages/buyer/Orders";

// seller pages
import SellerDashboard from "@/pages/seller/Dashboard";
import Listings from "@/pages/seller/Listings";

// common pages
import Login from "@/pages/common/Login";
import NotFound from "@/pages/common/NotFound";

const AppRouter = () => (
  <Routes>
    {/* BUYER APP — public */}
    <Route element={<BuyerLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/orders" element={<OrdersPage />} />
    </Route>

    {/* SELLER APP — protected */}
    <Route element={<SellerLayout />}>
      <Route path="/seller" element={<SellerDashboard />} />
      <Route path="/seller/listings" element={<Listings />} />
    </Route>

    {/* ADMIN APP — protected */}
    <Route element={<AdminLayout />}>
      <Route path="/admin" element={<AdminDashboard />} />
    </Route>

    {/* COMMON */}
    <Route path="/login" element={<Login />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRouter;
```

---

## What Happens When User Visits /products

```
1. User clicks "Products" link in Header
         ↓
2. Link changes URL to /products
         ↓
3. Router matches /products → inside BuyerLayout
         ↓
4. BuyerLayout renders:
   ┌──────────────────────────────┐
   │         Header               │ ← untouched, no re-render
   ├──────────────────────────────┤
   │      ProductsPage            │ ← Outlet swaps this in
   │   (useProducts hook runs)    │
   │   (SearchBar + ProductCards) │
   ├──────────────────────────────┤
   │         Footer               │ ← untouched, no re-render
   └──────────────────────────────┘
```

---

## What Happens When User Visits /cart

```
Same BuyerLayout — Header and Footer never re-render
Only Outlet swaps ProductsPage → CartPage

   ┌──────────────────────────────┐
   │         Header               │ ← same
   ├──────────────────────────────┤
   │        CartPage              │ ← Outlet swapped
   │   (useCart hook runs)        │
   │   (CartItems + Total)        │
   ├──────────────────────────────┤
   │         Footer               │ ← same
   └──────────────────────────────┘
```

---

## Golden Rules

```
Base modules      →  never import from ui/, hooks/, pages/
UI modules        →  only import from base/
Hooks             →  no JSX, no styles — logic only
Layout            →  static frame, uses Outlet for body
Pages             →  body/content only, no Header/Footer
Services          →  all API calls live here, nowhere else
Constants         →  no magic strings or numbers in code
```

---

## Vite Config — Clean Imports

```js
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // enables @/ imports
    },
  },
});
```

```js
// ❌ messy relative import
import Button from "../../../components/base/Button";

// ✅ clean alias import
import Button from "@/components/base/Button";
```

---

_Save this file — refer back when building each layer of the app._
