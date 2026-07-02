import Button from "@/components/primitives/Button";
import Input from "@/components/primitives/Input";
import "./InputGroup.css";

const InputGroup = ({
  type,
  placeholder,
  className,
  label = "Label",
  error,
  ...props
}) => (
  <div className="input-group">
    <label>{label}</label>
    <Input
      type={type}
      placeholder={placeholder}
      className={className}
      {...props}
    />
    {error && <small className="color-danger">{error}</small>}
  </div>
);

export default InputGroup;
