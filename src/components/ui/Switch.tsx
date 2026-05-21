interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id?: string;
}

export function Switch({ checked, onChange, label, id }: SwitchProps) {
  const switchId = id ?? "switch-toggle";
  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        id={switchId}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${checked ? "bg-green-500" : "bg-slate-300"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-300 ${checked ? "translate-x-5" : ""}`}
        />
      </button>
      {label && (
        <label htmlFor={switchId} className="text-sm font-medium text-slate-700 cursor-pointer">
          {label}
        </label>
      )}
    </div>
  );
}
