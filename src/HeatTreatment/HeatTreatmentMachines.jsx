import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./HeatTreatmentMachines.css";

/* =========================================================
   STEP 1 — DATA
   Everything shown on the screen comes from these arrays.
   Later you can replace them with data from your API.
========================================================= */

/* The rows shown inside every machine card.
   [ text shown on screen , field name inside the machine object ] */
const ROWS = [
  ["Avg Lead Time", "leadTime"],
  ["Current Job", "currentJob"],
  ["Total Energy", "energy"],
  ["In Progress", "inProgress"],
  ["Next Job", "nextJob"],
  ["Avg Cycle Time", "cycleTime"],
  ["Available Time", "availableTime"],
];

/* One object = one machine card.
   tone: "warning" -> orange badge, red bar, delay message
         "active"  -> green badge, green bar, "On track"
   progress: width of the bar at the bottom (0 to 100)  */
const MACHINES = [
  {
    id: 1,
    name: "Vacuum Furnace - HT1",
    tone: "warning",
    leadTime: "3.5d",
    currentJob: "FD-106",
    energy: "36,000 MJ",
    inProgress: "25 pcs",
    nextJob: "FD-107 (35 pcs waiting)",
    cycleTime: "8.0 hrs",
    availableTime: "1.6d",
    statusTitle: "Delay Status",
    statusText: "1 day(s) behind schedule",
    progress: 38,
  },
  {
    id: 2,
    name: "Vacuum Furnace - HT1",
    tone: "warning",
    leadTime: "5.5d",
    currentJob: "FD-108",
    energy: "33,000 MJ",
    inProgress: "34 pcs",
    nextJob: "FD-109 (52 pcs waiting)",
    cycleTime: "5.0 hrs",
    availableTime: "1.4d",
    statusTitle: "Delay Status",
    statusText: "1 day(s) behind schedule",
    progress: 38,
  },
  {
    id: 3,
    name: "Tempering Furnace",
    tone: "active",
    leadTime: "2.1d",
    currentJob: "FD-110",
    energy: "28,000 MJ",
    inProgress: "34 pcs",
    nextJob: "FD-111 (28 pcs waiting)",
    cycleTime: "9.0 hrs",
    availableTime: "0.9d",
    statusTitle: "Schedule Status",
    statusText: "On track",
    progress: 75,
  },
];

/* The 4 bar colours of the chart (also used for the legend).
   "key" must match the field names used in FORECAST below. */
const SERIES = [
  { key: "under", label: "Under capacity (<70%)", color: "#c4c9d4" },
  { key: "optimal", label: "Optimal (70- 90%)", color: "#0b57c4" },
  { key: "high", label: "High load (90-110%)", color: "#f59a2e" },
  { key: "overload", label: "Overload (>110%)", color: "#f0607f" },
];

/* One object = one week on the chart (values are percentages). */
const FORECAST = [
  { week: "W1", under: 45, optimal: 70, high: 30, overload: 61 },
  { week: "W2", under: 20, optimal: 39, high: 56, overload: 37 },
  { week: "W3", under: 79, optimal: 82, high: 73, overload: 36 },
  { week: "W4", under: 79, optimal: 74, high: 58, overload: 45 },
  { week: "W5", under: 61, optimal: 57, high: 73, overload: 38 },
  { week: "W6", under: 47, optimal: 63, high: 47, overload: 67 },
  { week: "W7", under: 78, optimal: 51, high: 36, overload: 85 },
  { week: "W8", under: 38, optimal: 28, high: 31, overload: 66 },
  { week: "W9", under: 20, optimal: 28, high: 49, overload: 69 },
  { week: "W10", under: 59, optimal: 28, high: 69, overload: 36 },
  { week: "W11", under: 43, optimal: 70, high: 85, overload: 40 },
  { week: "W12", under: 70, optimal: 30, high: 42, overload: 42 },
];

/* =========================================================
   STEP 2 — ONE MACHINE CARD
   This small component draws ONE card.
   We call it once for every machine in the MACHINES array.
========================================================= */
function MachineCard({ machine }) {
  const isWarning = machine.tone === "warning";

  return (
    <div className="ht-machine">
      {/* Title + badge */}
      <div className="ht-machine-head">
        <h3>{machine.name}</h3>
        <span className={`ht-badge ht-badge-${machine.tone}`}>
          {isWarning ? "Warning" : "Active"}
        </span>
      </div>

      {/* The label / value rows */}
      <div className="ht-rows">
        {ROWS.map(([label, field]) => (
          <div className="ht-row" key={field}>
            <span className="ht-label">{label}:</span>
            <span className="ht-value">{machine[field]}</span>
          </div>
        ))}

        {/* Last row: delay / on track message */}
        <div className="ht-row">
          <span className="ht-label">{machine.statusTitle}:</span>
          <span className={`ht-status ht-status-${machine.tone}`}>
            <i>{isWarning ? "▲" : "✔"}</i>
            {machine.statusText}
          </span>
        </div>
      </div>

      {/* Progress bar at the bottom */}
      <div className="ht-bar">
        <span
          className={`ht-bar-fill ht-bar-${machine.tone}`}
          style={{ width: `${machine.progress}%` }}
        />
      </div>
    </div>
  );
}

/* =========================================================
   STEP 3 — THE WHOLE SCREEN
========================================================= */
export default function HeatTreatmentMachines() {
  return (
    <section className="ht-page">
      {/* ---------- Header ---------- */}
      <div className="ht-header">
        <div>
          <h2 className="ht-title">HEAT TREATMENT - Individual Machine Details</h2>
          <p className="ht-subtitle">
            Click any work center above to see individual machine-level details
          </p>
        </div>

        <span className="ht-pill">
          <i />
          Drill-down view | Color coded by delay status
        </span>
      </div>

      {/* ---------- Machine cards ---------- */}
      <div className="ht-machines">
        {MACHINES.map((machine) => (
          <MachineCard key={machine.id} machine={machine} />
        ))}
      </div>

      {/* ---------- Chart ---------- */}
      <div className="ht-chart-card">
        <div className="ht-chart-top">
          <div>
            <h3>Workload Forecast - Next 3 Months</h3>
            <p className="ht-chart-note">
              Based on APS scheduling | Color:
              <span className="ht-dot" style={{ background: SERIES[0].color }} />
              Low
              <span className="ht-dot" style={{ background: SERIES[1].color }} />
              Optimal
              <span className="ht-dot" style={{ background: SERIES[3].color }} />
              Overload
            </p>
          </div>

          {/* Legend (top right) */}
          <div className="ht-legend">
            {SERIES.map((s) => (
              <span key={s.key}>
                <i style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </div>
        </div>

        <div className="ht-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={FORECAST}
              barGap={2}
              barCategoryGap="22%"
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid vertical={false} stroke="#e5e8f0" strokeDasharray="3 3" />
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={{ stroke: "#cfd3dc" }}
                tick={{ fontSize: 10, fill: "#444" }}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 20, 40, 60, 80, 100]}
                tickFormatter={(v) => `${v}%`}
                tickLine={false}
                axisLine={false}
                width={38}
                tick={{ fontSize: 9, fill: "#7b8196" }}
              />
              <Tooltip
                cursor={{ fill: "rgba(20, 30, 70, 0.04)" }}
                formatter={(value, name) => [`${value}%`, name]}
              />

              {/* One <Bar> per colour */}
              {SERIES.map((s) => (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.label}
                  fill={s.color}
                  radius={[2, 2, 0, 0]}
                  maxBarSize={9}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
