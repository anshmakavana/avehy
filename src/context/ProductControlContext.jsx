// context/ProductControlContext.jsx
import { createContext, useContext } from "react";
import useProductControl from "@/hooks/buyer/useProductControl";

const ProductControlContext = createContext(null);

export const ProductControlProvider = ({ children }) => {
  const productControl = useProductControl();

  return (
    <ProductControlContext.Provider value={productControl}>
      {children}
    </ProductControlContext.Provider>
  );
};

export const useProductControlContext = () => {
  const context = useContext(ProductControlContext);
  if (!context) {
    throw new Error(
      "useProductControlContext must be used within a ProductControlProvider",
    );
  }
  return context;
};
