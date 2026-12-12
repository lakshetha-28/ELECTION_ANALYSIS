import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend,
} from "recharts";
import {
  Users, Vote, Building2, TrendingUp, MapPin, Award,
  ArrowUpRight,
} from "lucide-react";
import { parties, trendData, stateData, kpiData, voterTurnout } from "@/lib/mock-data";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const kpis = [
  { label: "Total Seats", value: kpiData.totalSeats, icon: Building2, link: "/dashboard/constituencies" },
  { label: "Total Voters", value: kpiData.totalVoters, icon: Users, link: "/dashboard/trends" },
  { label: "Voter Turnout", value: kpiData.voterTurnout, icon: Vote, link: "/dashboard/trends" },
  { label: "Parties Contested", value: kpiData.totalParties, icon: Award, link: "/dashboard/parties" },
  { label: "Total Candidates", value: kpiData.totalCandidates, icon: MapPin, link: "/dashboard/constituencies" },
  { label: "Avg Win Margin", value: kpiData.avgMargin, icon: TrendingUp, link: "/dashboard/predictions" },
];

const COLORS = parties.map((p) => p.color);

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display gradient-text">Election Dashboard</h1>
        <p className="text-muted-foreground mt-1">Indian General Elections — Comprehensive Analysis</p>
      </div>

      {/* KPIs */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            onClick={() => navigate(kpi.link)}
            className="glass-card-hover p-4 cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-2">
              <kpi.icon className="w-5 h-5 text-primary" />
              <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-2xl font-bold font-display text-foreground">{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Party Seats */}
        <motion.div
          variants={item}
          onClick={() => navigate("/dashboard/parties")}
          className="glass-card-hover p-6 cursor-pointer"
        >
          <h3 className="text-lg font-semibold font-display mb-4">Party-wise Seat Distribution (2019)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={parties}>
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "hsl(222 47% 9%)",
                  border: "1px solid hsl(222 30% 18%)",
                  borderRadius: 8,
                  color: "hsl(210 40% 95%)",
                }}
              />
              <Bar dataKey="seats" radius={[6, 6, 0, 0]}>
                {parties.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Vote Share Pie */}
        <motion.div
          variants={item}
          onClick={() => navigate("/dashboard/parties")}
          className="glass-card-hover p-6 cursor-pointer"
        >
          <h3 className="text-lg font-semibold font-display mb-4">Vote Share Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={parties}
                dataKey="vote_share"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={55}
                strokeWidth={2}
                stroke="hsl(222 47% 6%)"
              >
                {parties.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(222 47% 9%)",
                  border: "1px solid hsl(222 30% 18%)",
                  borderRadius: 8,
                  color: "hsl(210 40% 95%)",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Trend + Top States */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          variants={item}
          onClick={() => navigate("/dashboard/trends")}
          className="glass-card-hover p-6 cursor-pointer"
        >
          <h3 className="text-lg font-semibold font-display mb-4">Historical Seat Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
              <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: "hsl(222 47% 9%)",
                  border: "1px solid hsl(222 30% 18%)",
                  borderRadius: 8,
                  color: "hsl(210 40% 95%)",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="BJP" stroke="#FF9933" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="INC" stroke="#00BFFF" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="Others" stroke="#888888" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          variants={item}
          onClick={() => navigate("/dashboard/constituencies")}
          className="glass-card-hover p-6 cursor-pointer"
        >
          <h3 className="text-lg font-semibold font-display mb-4">Top States by Seats</h3>
          <div className="space-y-3">
            {stateData.slice(0, 6).map((st) => (
              <div key={st.state} className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground w-32 shrink-0">{st.state}</span>
                <div className="flex-1 h-6 bg-secondary rounded-full overflow-hidden flex">
                  <div className="h-full" style={{ width: `${(st.bjp / st.seats) * 100}%`, background: "#FF9933" }} />
                  <div className="h-full" style={{ width: `${(st.inc / st.seats) * 100}%`, background: "#00BFFF" }} />
                  <div className="h-full" style={{ width: `${(st.others / st.seats) * 100}%`, background: "#888" }} />
                </div>
                <span className="text-sm font-medium w-8 text-right text-foreground">{st.seats}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Turnout */}
      <motion.div variants={item} className="glass-card p-6">
        <h3 className="text-lg font-semibold font-display mb-4">Voter Turnout Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={voterTurnout}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
            <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis domain={[50, 75]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip
              contentStyle={{
                background: "hsl(222 47% 9%)",
                border: "1px solid hsl(222 30% 18%)",
                borderRadius: 8,
                color: "hsl(210 40% 95%)",
              }}
            />
            <Line type="monotone" dataKey="turnout" stroke="hsl(142 70% 45%)" strokeWidth={2} dot={{ r: 5, fill: "hsl(142 70% 45%)" }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
