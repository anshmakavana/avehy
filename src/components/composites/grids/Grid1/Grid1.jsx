import "./Grid1.css";
import Image from "../../../primitives/Image";

const Grid1 = ({ gridData }) => {
  return (
    <ul className="grid1">
      {gridData.map((each, index) => (
        <li key={each.id || index} className="">
          <Image src={each.src} />
        </li>
      ))}
    </ul>
  );
};

export default Grid1;
