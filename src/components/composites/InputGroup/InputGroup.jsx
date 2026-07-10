import Button from "@/components/primitives/Button";
import Input from "@/components/primitives/Input";
import "./InputGroup.css";

const InputGroup = ({ type, className, label = "Label", error, ...rest }) => (
  <div className="input-group">
    <label className={className}>
      <span>{label}</span>
      <Input type={type} {...rest} />
    </label>
    {error && <small className="color-danger">{error}</small>}
  </div>
);

export default InputGroup;
