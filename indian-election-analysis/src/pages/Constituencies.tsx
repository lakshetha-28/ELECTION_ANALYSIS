import { motion } from "framer-motion";
import { constituencyData, stateData } from "@/lib/mock-data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { MapPin, Search } from "lucide-react";
import { useState } from "react";

const Constituencies = () => {
  const [search, setSearch] = useState("");
  const filtered = constituencyData.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.state.toLowerCase().includes(search.toLowerCase())
  );

  const partyColor: Record<string, string> = {
    BJP: "#FF9933", INC: "#00BFFF", TMC: "#2E8B57", DMK: "#FF0000",
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display gradient-text">Constituency Analysis</h1>
          <p className="text-muted-foreground mt-1">Detailed breakdown of all 543 constituencies</p>
        </div>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search constituency..."
            className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      {/* State-wise bar chart */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold font-display mb-4">State-wise Seat Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={stateData} layout="vertical">
            <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis dataKey="state" type="category" width={120} stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <Tooltip
              contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }}
            />
            <Bar dataKey="bjp" stackId="a" fill="#FF9933" />
            <Bar dataKey="inc" stackId="a" fill="#00BFFF" />
            <Bar dataKey="others" stackId="a" fill="#888888" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Constituency Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Constituency</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">State</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Winner</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-muted-foreground">Margin</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-muted-foreground">Turnout</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <motion.tr
                  key={c.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/50 hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-medium text-foreground">{c.name}</span>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">{c.state}</td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-1 rounded-md text-xs font-semibold"
                      style={{
                        background: (partyColor[c.winner] || "#888") + "22",
                        color: partyColor[c.winner] || "#888",
                      }}
                    >
                      {c.winner}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right font-mono text-foreground">{c.margin.toLocaleString()}</td>
                  <td className="px-6 py-3 text-right text-muted-foreground">{c.turnout}%</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Constituencies;
