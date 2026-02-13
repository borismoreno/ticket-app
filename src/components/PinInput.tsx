export default function PinInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <input
      type="password"
      maxLength={4}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded-xl p-4 text-center text-2xl tracking-widest"
      placeholder="••••"
    />
  );
}
