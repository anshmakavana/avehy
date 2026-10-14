const Button = ({
  type = "button",
  children = "",
  className = "",
  ref,
  ...props
}) => (
  <button ref={ref} type={type} className={className} {...props}>
    {children}
  </button>
);

export default Button;