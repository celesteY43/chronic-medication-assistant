interface TimePickerProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
}

export function TimePicker({ label, values, onChange }: TimePickerProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-base font-semibold text-stone-700">{label}</span>
      <div className="space-y-3">
        {values.map((value, index) => (
          <input
            className="w-full rounded-2xl border border-stone-300 px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
            key={`${label}-${index}`}
            onChange={(event) => {
              const next = [...values];
              next[index] = event.target.value;
              onChange(next);
            }}
            type="time"
            value={value}
          />
        ))}
      </div>
    </label>
  );
}
