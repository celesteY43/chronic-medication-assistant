interface TextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TextInput({ label, value, onChange, placeholder }: TextInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-base font-semibold text-stone-700">{label}</span>
      <input
        className="w-full rounded-2xl border border-stone-300 px-4 py-3 text-lg outline-none transition focus:border-[#114b43]"
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        value={value}
      />
    </label>
  );
}
