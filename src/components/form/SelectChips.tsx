interface SelectChipsProps {
  label: string;
  options: string[];
  value?: string;
  onChange: (value: string) => void;
}

export function SelectChips({ label, options, value, onChange }: SelectChipsProps) {
  return (
    <div>
      <p className="mb-2 text-base font-semibold text-stone-700">{label}</p>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <button
            className={`rounded-full px-4 py-2 text-base font-semibold transition ${value === option ? "bg-[#114b43] text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}
            key={option}
            onClick={() => onChange(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
