interface TextInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "url";
  required?: boolean;
  className?: string;
}

export default function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  className = "",
}: TextInputProps) {
  const focusRingColor = type === "email" ? "focus:ring-indigo-500" : "focus:ring-purple-500";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label} {required && <span className="text-red-500">*</span>}</label>
      <input
        className={`w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 ${focusRingColor} focus:border-transparent transition-all ${className}`}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
}

