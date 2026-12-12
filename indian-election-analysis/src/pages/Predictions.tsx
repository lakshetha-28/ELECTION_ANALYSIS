import { motion } from "framer-motion";
import { predictionData } from "@/lib/mock-data";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { Brain, TrendingUp, AlertCircle } from "lucide-react";

const confidenceColor = (c: number) => {
  if (c >= 75) return "hsl(142 70% 45%)";
  if (c >= 60) return "hsl(38 92% 50%)";
  return "hsl(0 72% 51%)";
};

const Predictions = () => {
  const totalPredicted = predictionData.reduce((a, b) => a + b.predicted, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display gradient-text">Election Predictions</h1>
        <p className="text-muted-foreground mt-1">AI-powered forecasting with confidence scores</p>
      </div>

      {/* Disclaimer */}
      <div className="glass-card p-4 flex gap-3 border-l-4" style={{ borderLeftColor: "hsl(38 92% 50%)" }}>
        <AlertCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground">
          Predictions are based on historical data patterns and statistical models. Actual results may vary significantly. For informational purposes only.
        </p>
      </div>

      {/* Prediction Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {predictionData.map((p, i) => (
          <motion.div
            key={p.party}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover p-5 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">{p.party}</span>
            </div>
            <p className="text-3xl font-bold font-display text-foreground">{p.predicted}</p>
            <p className="text-xs text-muted-foreground mb-3">predicted seats</p>
            <div className="w-full bg-secondary rounded-full h-2 mb-1">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${p.confidence}%`, background: confidenceColor(p.confidence) }}
              />
            </div>
            <p className="text-xs" style={{ color: confidenceColor(p.confidence) }}>
              {p.confidence}% confidence
            </p>
          </motion.div>
        ))}
      </div>

      {/* Predicted Seats Chart */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold font-display mb-4">Predicted Seat Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={predictionData}>
            <XAxis dataKey="party" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
            <Bar dataKey="predicted" radius={[6, 6, 0, 0]}>
              {predictionData.map((p, i) => (
                <Cell key={i} fill={confidenceColor(p.confidence)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Prediction Summary
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Predicted</p>
            <p className="text-2xl font-bold font-display text-foreground">{totalPredicted} / 543</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Majority Mark</p>
            <p className="text-2xl font-bold font-display text-foreground">272 seats</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Leading Party</p>
            <p className="text-2xl font-bold font-display" style={{ color: "hsl(142 70% 45%)" }}>
              {predictionData.sort((a, b) => b.predicted - a.predicted)[0].party}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Predictions;
