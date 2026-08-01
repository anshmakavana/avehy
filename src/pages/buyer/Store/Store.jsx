import "./Store.css";
import { useParams } from "react-router-dom";
import StoreInner from "../../../components/composites/StoreInner";

const Store = () => {
  return (
    <div className="store">
      <StoreInner />
    </div>
  );
};

export default Store;
