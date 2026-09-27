import "./Category.css";
import { useParams } from "react-router-dom";
import CategoryInner from "../../../components/composites/home/CategoryInner/CategoryInner";

const CategoryPage = () => {
  const { categoryId } = useParams();

  return (
    <div className="category">
      <CategoryInner categoryId={categoryId} />
    </div>
  );
};

export default CategoryPage;
