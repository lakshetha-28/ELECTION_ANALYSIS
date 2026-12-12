import { motion } from "framer-motion";
import { parties } from "@/lib/mock-data";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
} from "recharts";

const radarData = parties.slice(0, 5).map((p) => ({
  party: p.name,
  seats: (p.seats / 303) * 100,
  voteShare: p.vote_share,
  states: Math.floor(Math.random() * 30) + 5,
}));

const PartyPerformance = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display gradient-text">Party Performance</h1>
        <p className="text-muted-foreground mt-1">Comparative analysis across all major parties</p>
      </div>

      {/* Party Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {parties.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card-hover p-4 text-center"
          >
            <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-lg font-bold font-display"
              style={{ background: p.color + "22", color: p.color }}>
              {p.name.charAt(0)}
            </div>
            <p className="font-semibold text-foreground">{p.name}</p>
            <p className="text-2xl font-bold font-display mt-1" style={{ color: p.color }}>{p.seats}</p>
            <p className="text-xs text-muted-foreground">seats won</p>
            <p className="text-sm text-muted-foreground mt-1">{p.vote_share}% votes</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Seats Bar */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold font-display mb-4">Seats Won Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={parties}>
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
              <Bar dataKey="seats" radius={[6, 6, 0, 0]}>
                {parties.map((p, i) => <Cell key={i} fill={p.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold font-display mb-4">Multi-dimensional Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(222 30% 18%)" />
              <PolarAngleAxis dataKey="party" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <PolarRadiusAxis stroke="hsl(222 30% 18%)" fontSize={10} />
              <Radar name="Seat %" dataKey="seats" stroke="hsl(142 70% 45%)" fill="hsl(142 70% 45%)" fillOpacity={0.2} />
              <Radar name="Vote %" dataKey="voteShare" stroke="hsl(38 92% 50%)" fill="hsl(38 92% 50%)" fillOpacity={0.2} />
              <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default PartyPerformance;
