import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useQuery } from "@tanstack/react-query";
import { scoreStorage } from "@/lib/scoreStorage";
import { GameCard } from "@/components/GameCard";

/** The last ten rounds. With `card`, inside a card of its own (no empty card before the first round). */
export function ScoreHistory({ card = false }: { card?: boolean }) {
  const { data: scores } = useQuery({
    queryKey: scoreStorage.getQueryKey(),
    queryFn: scoreStorage.getScores,
  });

  if (!scores || scores.length === 0) return null;
  const recent = scores.slice(-10);

  const chart = (
    <div className="w-full h-64">
      <h3 className="text-lg font-semibold mb-4">Dina senaste rundor</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={recent} margin={{ top: 5, right: 20, bottom: 20, left: 20 }}>
          <XAxis
            dataKey="timestamp"
            angle={-45}
            textAnchor="end"
            height={60}
            interval={0}
            tick={{ fontSize: 12 }}
          />
          <YAxis allowDecimals={false} />
          <Tooltip formatter={(v) => [v, "Poäng"]} />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#8B5CF6"
            strokeWidth={2}
            dot={{ fill: "#8B5CF6", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  return card ? <GameCard className="mt-8">{chart}</GameCard> : chart;
}
