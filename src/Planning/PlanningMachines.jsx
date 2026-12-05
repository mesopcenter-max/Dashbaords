import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./PlanningMachines.css";

const ROWS = [
  ["Avg Lead Time", "leadTime"],
  ["Current Job", "currentJob"],
  ["Run Time", "runTime"],
  ["Total Energy", "energy"],
  ["In Progress", "inProgress"],
  ["Next Job", "nextJob"],
  ["Avg Cycle Time", "cycleTime"],
  ["Available Time", "availableTime"],
];

const MACHINES = [
  {
    id: "planning-1",
    name: "Planning - 1",
    status: "Active",
    leadTime: "0.5d",
    currentJob: "FD-101",
    runTime: "7.5 hrs",
    energy: "36,000 MJ",
    inProgress: "23 pcs",
    nextJob: "FD-102 (12 pcs waiting)",
    cycleTime: "8.0 hrs",
    availableTime: "0.2d",
    schedule: { label: "On track", tone: "ok" }, // tone: ok | delay
  },
  {
    id: "planning-2",
    name: "Planning - 2",
    status: "Active",
    leadTime: "0.4d",
    currentJob: "FD-103",
    runTime: "6 hrs",
    energy: "43,000 MJ",
    inProgress: "20 pcs",
    nextJob: "FD-104 (8 pcs waiting)",
    cycleTime: "8.0 hrs",
    availableTime: "0.2d",
    schedule: { label: "Slight Delay", tone: "delay" },
  },
  {
    id: "planning-3",
    name: "Planning - 3",
    status: "Active",
    leadTime: "0.5d",
    currentJob: "FD-101",
    runTime: "7.5 hrs",
    energy: "36,000 MJ",
    inProgress: "23 pcs",
    nextJob: "FD-102 (12 pcs waiting)",
    cycleTime: "8.0 hrs",
    availableTime: "0.2d",
    schedule: { label: "On track", tone: "ok" },
  },
];

const SERIES = [
  { key: "under", label: "Under capacity (<70%)", color: "#c4c9d4" },
  { key: "optimal", label: "Optimal (70- 90%)", color: "#0b57c4" },
  { key: "high", label: "High load (90-110%)", color: "#f59a2e" },
  { key: "overload", label: "Overload (>110%)", color: "#f0607f" },
];

const FORECAST = [
  { week: "W1", under: 45, optimal: 70, high: 30, overload: 61 },
  { week: "W2", under: 20, optimal: 39, high: 56, overload: 37 },
  { week: "W3", under: 79, optimal: 82, high: 73, overload: 36 },
  { week: "W4", under: 79, optimal: 74, high: 58, overload: 45 },
  { week: "W5", under: 61, optimal: 55, high: 73, overload: 38 },
  { week: "W6", under: 47, optimal: 63, high: 47, overload: 67 },
  { week: "W7", under: 78, optimal: 51, high: 36, overload: 85 },
  { week: "W8", under: 38, optimal: 28, high: 31, overload: 66 },
  { week: "W9", under: 20, optimal: 28, high: 49, overload: 69 },
  { week: "W10", under: 59, optimal: 28, high: 69, overload: 36 },
  { week: "W11", under: 43, optimal: 70, high: 85, overload: 40 },
  { week: "W12", under: 70, optimal: 30, high: 42, overload: 42 },
];

function MachineCard({ machine, active, onSelect }) {
  return (
    <div
      className={`pm-machine ${active ? "pm-machine-active" : ""}`}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(machine)}
      onKeyDown={(e) => e.key === "Enter" && onSelect(machine)}
    >
      <div className="pm-machine-head">
        <h3>{machine.name}</h3>
        <span className="pm-active-badge">
          <i />
          {machine.status}
        </span>
      </div>

      <dl className="pm-rows">
        {ROWS.map(([label, key]) => (
          <div key={key} className="pm-row">
            <dt>{label}:</dt>
            <dd>{machine[key]}</dd>
          </div>
        ))}

        <div className="pm-row">
          <dt>Schedule Status:</dt>
          <dd className={`pm-schedule pm-schedule-${machine.schedule.tone}`}>
            <i className="pm-schedule-icon" />
            {machine.schedule.label}
          </dd>
        </div>
      </dl>
    </div>
  );
}


export default function PlanningMachines({
  title = "PLANNING",
  machines = MACHINES,
  forecast = FORECAST,
  onMachineSelect,
}) {
  const [activeId, setActiveId] = useState(null);

  const handleSelect = (machine) => {
    setActiveId(machine.id);
    onMachineSelect?.(machine);
  };

  return (
    <section className="pm-page">
      {/* ===== Header ===== */}
      <div className="pm-header">
        <div>
          <h2 className="pm-title">{title} - Individual Machine Details</h2>
          <p className="pm-subtitle">
            Click any work center above to see individual machine-level details
          </p>
        </div>

        <span className="pm-pill">
          <i />
          Drill-down view | Color coded by delay status
        </span>
      </div>

      {/* ===== Machine cards ===== */}
      <div className="pm-machines">
        {machines.map((machine) => (
          <MachineCard
            key={machine.id}
            machine={machine}
            active={activeId === machine.id}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {/* ===== Workload forecast chart ===== */}
      <div className="pm-chart-card">
        <div className="pm-chart-top">
          <div>
            <h3>Workload Forecast - Next 3 Months</h3>
            <p className="pm-chart-note">
              Based on APS scheduling | Color:
              <span className="pm-dot" style={{ background: SERIES[0].color }} />
              Low
              <span className="pm-dot" style={{ background: SERIES[1].color }} />
              Optimal
              <span className="pm-dot" style={{ background: SERIES[3].color }} />
              Overload
            </p>
          </div>

          <div className="pm-legend">
            {SERIES.map((s) => (
              <span key={s.key}>
                <i style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </div>
        </div>

        <div className="pm-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={forecast}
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
