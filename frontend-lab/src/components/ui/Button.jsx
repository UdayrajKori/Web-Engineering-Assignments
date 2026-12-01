const variants = {
  primary: "bg-primary text-primary-contrast hover:opacity-90 cursor-pointer",

  ghost: "border border-line text-fg hover:bg-surface cursor-pointer",
};

export function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-card px-4 py-2 font-medium transition
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] ?? variants.primary}
        ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
