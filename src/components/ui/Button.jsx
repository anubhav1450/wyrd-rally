export function Button({
  variant = "secondary",
  size = "md",
  type = "button",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`r-btn r-btn--${variant} r-btn--${size} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
