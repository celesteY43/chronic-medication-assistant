interface NumberInputProps {
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
}

export function NumberInput({ label, value, min = 0, onChange }: NumberInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-base font-semibold text-stone-700">{label}</span>
      <input
        className="w-full rounded-2xl border border-stone-300 px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        type="number"
        value={value}
      />
    </label>
  );
}
