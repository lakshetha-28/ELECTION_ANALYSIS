import { motion } from "framer-motion";
import { trendData, voterTurnout } from "@/lib/mock-data";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, AreaChart, Area,
} from "recharts";
import { Lightbulb, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

const insights = [
  { icon: TrendingUp, text: "BJP has shown a consistent upward trend since 2014, with significant gains in North and West India.", type: "positive" },
  { icon: TrendingDown, text: "INC seats have declined from 206 (2009) to 52 (2019), losing strongholds in multiple states.", type: "negative" },
  { icon: Lightbulb, text: "Regional parties maintain 35-40% seat share consistently, indicating strong federalism in Indian politics.", type: "insight" },
  { icon: AlertTriangle, text: "Voter turnout plateaued around 66-67% since 2014, suggesting potential voter fatigue in certain demographics.", type: "warning" },
];

const colorMap: Record<string, string> = {
  positive: "hsl(142 70% 45%)",
  negative: "hsl(0 72% 51%)",
  insight: "hsl(38 92% 50%)",
  warning: "hsl(38 92% 50%)",
};

const Trends = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display gradient-text">Trends & Insights</h1>
        <p className="text-muted-foreground mt-1">Historical patterns and AI-generated analysis</p>
      </div>

      {/* AI Insights */}
      <div className="grid md:grid-cols-2 gap-4">
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover p-4 flex gap-4"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: colorMap[insight.type] + "22" }}>
              <insight.icon className="w-5 h-5" style={{ color: colorMap[insight.type] }} />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{insight.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Historical Trend */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold font-display mb-4">Historical Seat Trends (2004-2024)</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
            <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
            <Legend />
            <Area type="monotone" dataKey="BJP" stroke="#FF9933" fill="#FF9933" fillOpacity={0.15} strokeWidth={2} />
            <Area type="monotone" dataKey="INC" stroke="#00BFFF" fill="#00BFFF" fillOpacity={0.15} strokeWidth={2} />
            <Area type="monotone" dataKey="Others" stroke="#888" fill="#888" fillOpacity={0.1} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Turnout */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold font-display mb-4">Voter Turnout Progression</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={voterTurnout}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
            <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis domain={[50, 75]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
            <Line type="monotone" dataKey="turnout" stroke="hsl(142 70% 45%)" strokeWidth={3} dot={{ r: 6, fill: "hsl(142 70% 45%)" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default Trends;
