import Button from "@/components/primitives/Button";
import Input from "@/components/primitives/Input";
import "./InputGroup.css";

const InputGroup = ({ type, className, label = "Label", error, ...rest }) => {
  const { checked } = rest;
  return (
    <div className="input-group">
      <label className={className}>
        <Input type={type} {...rest} />
        <span>{label}</span>
      </label>
      {error && <small className="color-danger">{error}</small>}
    </div>
  );
};

export default InputGroup;
