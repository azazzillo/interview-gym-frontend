export function Card({ children, className = "", hover = false, ...props }) {
  return (
    <div
      className={`
        bg-[var(--color-surface)] border border-[var(--color-border)]
        rounded-2xl overflow-hidden
        ${hover ? "transition-all duration-200 hover:border-[var(--color-accent)]/40 hover:shadow-lg hover:shadow-[var(--color-accent)]/5 cursor-pointer" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

const badgeVariants = {
  default: "bg-[var(--color-surface-2)] text-[var(--color-text-muted)]",
  primary: "bg-[var(--color-accent)]/10 text-[var(--color-accent)]",
  success: "bg-green-500/10 text-green-600",
  warning: "bg-amber-500/10 text-amber-600",
  danger: "bg-red-500/10 text-red-500",
};

export function Badge({ children, variant = "default", className = "" }) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium
        ${badgeVariants[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}

export function Avatar({ src, name, size = "md", className = "" }) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-base", xl: "w-20 h-20 text-xl" };
  const initials = name ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?";

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`
        ${sizes[size]} rounded-full shrink-0 flex items-center justify-center font-semibold
        bg-[var(--color-accent)] text-white ${className}
      `}
    >
      {initials}
    </div>
  );
}

export function Spinner({ size = "md" }) {
  const sizes = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };
  return (
    <div className={`${sizes[size]} border-2 border-[var(--color-border)] border-t-[var(--color-accent)] rounded-full animate-spin`} />
  );
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="text-5xl mb-4">{icon}</div>}
      <h3 className="font-display text-lg font-semibold text-[var(--color-text)] mb-1">{title}</h3>
      {description && <p className="text-[var(--color-text-muted)] text-sm max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
