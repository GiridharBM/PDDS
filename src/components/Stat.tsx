interface StatProps {
  value: string;
  label: string;
}

export default function Stat({ value, label }: StatProps) {
  return (
    <div className="border-t-2 border-ink pt-2">
      <p className="font-mono text-3xl font-bold tabular-nums">{value}</p>
      <p className="mt-1 font-body text-sm text-ink/65">{label}</p>
    </div>
  );
}
