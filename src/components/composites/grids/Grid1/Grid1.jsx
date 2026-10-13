import Image from "../../../primitives/Image";

const Grid1 = ({ gridData }) => {
  return (
    <ul className="grid grid-cols-2 gap-4">
      {gridData.map((each, index) => (
        <li
          key={each.id || index}
          className="aspect-4/3 overflow-hidden rounded-md bg-quaternary border border-border"
        >
          <Image src={each.src} className="size-full object-cover" />
        </li>
      ))}
    </ul>
  );
};

export default Grid1;
