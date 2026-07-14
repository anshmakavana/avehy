// Accordion.jsx
import "./Accordion.css";
import Button from "../../primitives/Button";

const Accordion = ({ accordionData }) => {
  return (
    <ul className="accordion">
      {accordionData.map((each) => (
        <li key={each.id} className="accordion_item">
          <Button className="accordion_item_label">{each.label}</Button>
          <ul className="accordion_item_list">
            {each.value((each) => (
              <li key={each.id}>{each.label}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
};

export default Accordion;
