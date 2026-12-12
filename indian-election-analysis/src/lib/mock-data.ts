export const parties = [
  { name: "BJP", color: "#FF9933", seats: 303, vote_share: 37.4 },
  { name: "INC", color: "#00BFFF", seats: 52, vote_share: 19.5 },
  { name: "TMC", color: "#2E8B57", seats: 22, vote_share: 4.1 },
  { name: "DMK", color: "#FF0000", seats: 24, vote_share: 2.3 },
  { name: "YSRCP", color: "#0066CC", seats: 22, vote_share: 2.5 },
  { name: "Others", color: "#888888", seats: 120, vote_share: 34.2 },
];

export const trendData = [
  { year: "2004", BJP: 138, INC: 145, Others: 260 },
  { year: "2009", BJP: 116, INC: 206, Others: 221 },
  { year: "2014", BJP: 282, INC: 44, Others: 217 },
  { year: "2019", BJP: 303, INC: 52, Others: 188 },
  { year: "2024", BJP: 240, INC: 99, Others: 204 },
];

export const stateData = [
  { state: "Uttar Pradesh", seats: 80, bjp: 62, inc: 1, others: 17 },
  { state: "Maharashtra", seats: 48, bjp: 23, inc: 1, others: 24 },
  { state: "West Bengal", seats: 42, bjp: 18, inc: 2, others: 22 },
  { state: "Bihar", seats: 40, bjp: 17, inc: 1, others: 22 },
  { state: "Tamil Nadu", seats: 39, bjp: 0, inc: 8, others: 31 },
  { state: "Madhya Pradesh", seats: 29, bjp: 28, inc: 1, others: 0 },
  { state: "Karnataka", seats: 28, bjp: 25, inc: 1, others: 2 },
  { state: "Gujarat", seats: 26, bjp: 26, inc: 0, others: 0 },
  { state: "Rajasthan", seats: 25, bjp: 24, inc: 0, others: 1 },
  { state: "Andhra Pradesh", seats: 25, bjp: 0, inc: 0, others: 25 },
];

export const voterTurnout = [
  { year: "2004", turnout: 58.07 },
  { year: "2009", turnout: 58.19 },
  { year: "2014", turnout: 66.44 },
  { year: "2019", turnout: 67.40 },
  { year: "2024", turnout: 65.79 },
];

export const kpiData = {
  totalSeats: 543,
  totalVoters: "96.88 Cr",
  voterTurnout: "65.79%",
  totalParties: 744,
  totalCandidates: 8360,
  avgMargin: "12.4%",
};

export const constituencyData = [
  { name: "Varanasi", state: "UP", winner: "BJP", margin: 152513, turnout: 56.29 },
  { name: "Amethi", state: "UP", winner: "BJP", margin: 55120, turnout: 52.67 },
  { name: "Wayanad", state: "Kerala", winner: "INC", margin: 431770, turnout: 73.57 },
  { name: "Indore", state: "MP", winner: "BJP", margin: 1175092, turnout: 55.53 },
  { name: "Mumbai North", state: "MH", winner: "BJP", margin: 387612, turnout: 49.13 },
  { name: "Chennai South", state: "TN", winner: "DMK", margin: 260016, turnout: 55.62 },
  { name: "Kolkata North", state: "WB", winner: "TMC", margin: 122134, turnout: 62.44 },
  { name: "Thiruvananthapuram", state: "Kerala", winner: "INC", margin: 16077, turnout: 67.83 },
];

export const predictionData = [
  { party: "BJP", predicted: 280, confidence: 72 },
  { party: "INC", predicted: 120, confidence: 65 },
  { party: "TMC", predicted: 28, confidence: 78 },
  { party: "DMK", predicted: 22, confidence: 82 },
  { party: "Others", predicted: 93, confidence: 55 },
];
