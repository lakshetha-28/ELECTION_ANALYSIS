import { motion } from "framer-motion";
import { FileText, Download, Calendar } from "lucide-react";

const reports = [
  { title: "General Election 2024 Summary", date: "Jun 2024", type: "PDF", size: "2.4 MB" },
  { title: "State-wise Performance Report", date: "Jun 2024", type: "CSV", size: "1.1 MB" },
  { title: "Voter Turnout Analysis 2019-2024", date: "May 2024", type: "PDF", size: "3.2 MB" },
  { title: "Party Comparison Report", date: "Apr 2024", type: "PDF", size: "1.8 MB" },
  { title: "Constituency Deep Dive", date: "Mar 2024", type: "CSV", size: "5.6 MB" },
  { title: "Historical Trends 2004-2024", date: "Feb 2024", type: "PDF", size: "4.1 MB" },
];

const Reports = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display gradient-text">Reports</h1>
        <p className="text-muted-foreground mt-1">Download detailed election analysis reports</p>
      </div>

      <div className="grid gap-4">
        {reports.map((report, i) => (
          <motion.div
            key={report.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card-hover p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{report.title}</p>
                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {report.date}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-secondary text-xs">{report.type}</span>
                  <span>{report.size}</span>
                </div>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all text-sm font-medium">
              <Download className="w-4 h-4" />
              Download
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Reports;
