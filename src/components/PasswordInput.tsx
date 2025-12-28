interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  className?: string;
  focusRingColor?: "indigo" | "purple";
}

export default function PasswordInput({
  label,
  value,
  onChange,
  placeholder = "••••••••",
  required = false,
  minLength,
  className = "",
  focusRingColor = "indigo",
}: PasswordInputProps) {
  const ringColor = focusRingColor === "purple" ? "focus:ring-purple-500" : "focus:ring-indigo-500";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label} {required && <span className="text-red-500">*</span>}</label>
      <input
        className={`w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 ${ringColor} focus:border-transparent transition-all ${className}`}
        value={value}
        onChange={onChange}
        type="password"
        placeholder={placeholder}
        required={required}
        minLength={minLength}
      />
    </div>
  );
}

