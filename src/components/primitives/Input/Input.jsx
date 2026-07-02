import "./Input.css";

const Input = ({ type, placeholder='', className, ...props }) => (
  <input
    type={type}
    placeholder={placeholder}
    className={className}
    {...props}
  />
);

export default Input;
