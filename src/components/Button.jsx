/** Button. `as="a"` renders a link that looks like a button. */
export default function Button({
  variant = "secondary", // primary | secondary | ghost
  size = "md", // sm | md
  as: Tag = "button",
  className = "",
  children,
  ...props
}) {
  const type = Tag === "button" ? { type: props.type || "button" } : {};
  return (
    <Tag className={`btn btn--${variant} btn--${size} ${className}`.trim()} {...type} {...props}>
      {children}
    </Tag>
  );
}
