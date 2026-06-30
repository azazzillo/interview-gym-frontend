export function Input({ label, error, className = "", icon, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-[var(--color-text)]">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
            {icon}
          </span>
        )}
        <input
          className={`
            w-full bg-[var(--color-surface)] border border-[var(--color-border)]
            rounded-xl px-4 py-3 text-[var(--color-text)] text-sm
            placeholder:text-[var(--color-text-muted)]
            focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10
            transition-all duration-200
            ${icon ? "pl-10" : ""}
            ${error ? "border-red-400 focus:border-red-400 focus:ring-red-400/10" : ""}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Select({ label, error, className = "", children, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-[var(--color-text)]">{label}</label>
      )}
      <select
        className={`
          w-full bg-[var(--color-surface)] border border-[var(--color-border)]
          rounded-xl px-4 py-3 text-[var(--color-text)] text-sm
          focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10
          transition-all duration-200 cursor-pointer
          ${error ? "border-red-400" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Textarea({ label, error, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-[var(--color-text)]">{label}</label>
      )}
      <textarea
        className={`
          w-full bg-[var(--color-surface)] border border-[var(--color-border)]
          rounded-xl px-4 py-3 text-[var(--color-text)] text-sm
          placeholder:text-[var(--color-text-muted)]
          focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10
          transition-all duration-200 resize-none min-h-[120px]
          ${error ? "border-red-400" : ""}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
