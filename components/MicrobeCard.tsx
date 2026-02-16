import { Microbe } from "../types/microbes";

interface MicrobeCardProps {
  microbe: Microbe;
}

export default function MicrobeCard({ microbe }: MicrobeCardProps) {
  const borderColorClass =
    microbe.role === "beneficial"
      ? "border-green-500"
      : microbe.role === "neutral"
        ? "border-yellow-400"
        : "border-red-500";
  return (
    <div className={`border-2 ${borderColorClass} rounded-lg p-4 shadow-sm`}>
      <h2 className="text-lg font-semibold">{microbe.name}</h2>

      <div className="mt-2 text-sm text-white-600">
        <p>Type: {microbe.type}</p>
        <p>Abundance: {microbe.abundance}%</p>
        <p>Role: {microbe.role}</p>
      </div>
    </div>
  );
}
