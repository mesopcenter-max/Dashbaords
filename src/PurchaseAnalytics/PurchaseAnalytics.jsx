import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import "./PurchaseAnalytics.css";

/* =========================================================
   STEP 1 — DATA
   Everything on the screen comes from these arrays.
   Later you can replace them with data from your API.
========================================================= */

/* ---------- Heat map ---------- */

// The 4 stock levels (used for the legend AND for the cell colours)
const LEVELS = [
  { key: "high", label: "High stock", color: "#22a447" },
  { key: "sufficient", label: "Sufficient", color: "#facc15" },
  { key: "low", label: "Low Stock", color: "#fb923c" },
  { key: "critical", label: "Critical/Out of Stock", color: "#ef4444" },
];

const WEEKS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];

// One row per material. "weeks" has 12 values (W1 ... W12),
// each value is one of the LEVELS keys above.
const MATERIALS = [
  { name: "Steel Grade A", weeks: ["high", "high", "high", "high", "high", "high", "sufficient", "low", "low", "low", "low", "low"] },
  { name: "Aluminum 6061", weeks: ["high", "high", "high", "sufficient", "high", "high", "high", "high", "high", "low", "low", "low"] },
  { name: "Titanium", weeks: ["high", "high", "high", "high", "high", "high", "high", "high", "high", "high", "low", "low"] },
  { name: "Copper Alloy", weeks: ["low", "high", "high", "high", "high", "high", "high", "low", "high", "high", "high", "high"] },
  { name: "Iron Cast", weeks: ["low", "high", "high", "high", "high", "high", "high", "low", "low", "low", "high", "critical"] },
  { name: "Nickel Alloy", weeks: ["high", "high", "sufficient", "high", "high", "high", "high", "high", "high", "high", "low", "high"] },
  { name: "Bronze", weeks: ["sufficient", "low", "critical", "critical", "sufficient", "high", "sufficient", "high", "low", "sufficient", "low", "high"] },
  { name: "Polymer Composites", weeks: ["critical", "low", "low", "sufficient", "high", "high", "high", "low", "sufficient", "high", "high", "high"] },
];

/* ---------- Launch visibility chart ---------- */

// One object per month
const LAUNCHES = [
  { month: "Jan", approved: 36, pending: 22, forecasted: 29 },
  { month: "Feb", approved: 59, pending: 30, forecasted: 12 },
  { month: "Mar", approved: 60, pending: 30, forecasted: 34 },
  { month: "Apr", approved: 113, pending: 19, forecasted: 26 },
  { month: "May", approved: 98, pending: 24, forecasted: 31 },
  { month: "Jun", approved: 120, pending: 27, forecasted: 44 },
  { month: "Jul", approved: 80, pending: 30, forecasted: 74 },
  { month: "Aug", approved: 107, pending: 44, forecasted: 50 },
  { month: "Sep", approved: 160, pending: 46, forecasted: 46 },
  { month: "Oct", approved: 155, pending: 32, forecasted: 105 },
  { month: "Nov", approved: 86, pending: 78, forecasted: 68 },
  { month: "Dec", approved: 20, pending: 87, forecasted: 96 },
];

// add a "total" to every month (shown as the number above each bar)
const LAUNCH_DATA = LAUNCHES.map((m) => ({
  ...m,
  total: m.approved + m.pending + m.forecasted,
}));

// the 3 bar colours (also used for the legend)
const SERIES = [
  { key: "approved", label: "Approved", color: "#1d4ed8" },
  { key: "pending", label: "Pending Approval", color: "#fb923c" },
  { key: "forecasted", label: "Forecasted", color: "#d1d5db" },
];

/* ---------- Tables ---------- */

// Each table needs: columns (title + field name) and rows (data).
// The column with key "status" is drawn as a coloured pill.

const CONSUMABLE_COLUMNS = [
  { title: "Item", key: "item" },
  { title: "Status", key: "status" },
  { title: "Category", key: "category" },
  { title: "Quantity", key: "quantity" },
  { title: "Reorder Level", key: "reorder" },
];

const CONSUMABLES = [
  { item: "Lubricants & Oils", status: "Low Stock", category: "A", quantity: 200, reorder: 30 },
  { item: "Coolants", status: "On Order", category: "B", quantity: 150, reorder: 40 },
  { item: "Cutting Fluids", status: "Sufficient", category: "A", quantity: 100, reorder: 30 },
  { item: "Cleaning Solvents", status: "On Order", category: "C", quantity: 120, reorder: 40 },
  { item: "Filters", status: "Sufficient", category: "B", quantity: 70, reorder: 30 },
  { item: "Safety Gear", status: "Sufficient", category: "C", quantity: 30, reorder: 20 },
];

const TOOL_COLUMNS = [
  { title: "Tool Type", key: "tool" },
  { title: "Status", key: "status" },
  { title: "Available", key: "available" },
  { title: "In Use", key: "inUse" },
  { title: "On Order", key: "onOrder" },
];

const TOOLS = [
  { tool: "Drill Bits", status: "Low Stock", available: 50, inUse: 0, onOrder: 0 },
  { tool: "Milling Cutters", status: "On Order", available: 10, inUse: 0, onOrder: 0 },
  { tool: "Inserts", status: "Sufficient", available: 32, inUse: 0, onOrder: 0 },
  { tool: "Taps & Dies", status: "On Order", available: 20, inUse: 0, onOrder: 0 },
  { tool: "Abrasives", status: "Sufficient", available: 21, inUse: 0, onOrder: 0 },
  { tool: "Measuring Tools", status: "Sufficient", available: 12, inUse: 0, onOrder: 0 },
];

// which CSS class (colour) each status text gets
const STATUS_CLASS = {
  "Low Stock": "pa-pill-low",
  "On Order": "pa-pill-order",
  Sufficient: "pa-pill-ok",
};

/* =========================================================
   STEP 2 — SMALL COMPONENTS
========================================================= */

/* A reusable table. Give it columns + rows and it draws everything. */
function DataTable({ columns, rows }) {
  return (
    <div className="pa-table-scroll">
      <table className="pa-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.title}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.key === "status" ? (
                    // status column -> coloured pill
                    <span className={`pa-pill ${STATUS_CLASS[row.status]}`}>{row.status}</span>
                  ) : (
                    // every other column -> plain text
                    row[col.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================================================
   STEP 3 — THE WHOLE SCREEN
========================================================= */
export default function PurchaseAnalytics() {
  return (
    <section className="pa-page">
      {/* ---------- Header ---------- */}
      <div className="pa-head">
        <div>
          <h2 className="pa-title">PURCHASE - Purchase Material &amp; Analytics View</h2>
          <p className="pa-subtitle">
            Click any work center above to see individual machine-level details
          </p>
        </div>

        <span className="pa-pill-drill">
          <i />
          Drill-down view | Color coded by delay status
        </span>
      </div>

      {/* ---------- Row 1: heat map + chart ---------- */}
      <div className="pa-row">
        {/* Raw Material Heat Map */}
        <div className="pa-card">
          <div className="pa-card-top">
            <h3>Raw Material Heat Map</h3>

            <div className="pa-legend">
              {LEVELS.map((level) => (
                <span key={level.key}>
                  <i style={{ background: level.color }} />
                  {level.label}
                </span>
              ))}
            </div>
          </div>

          <div className="pa-table-scroll">
            <table className="pa-heat">
              <thead>
                <tr>
                  <th className="pa-heat-name">Material</th>
                  {WEEKS.map((w) => (
                    <th key={w}>{w}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {MATERIALS.map((material) => (
                  <tr key={material.name}>
                    <td className="pa-heat-name">{material.name}</td>

                    {material.weeks.map((levelKey, i) => {
                      // find the colour for this level
                      const level = LEVELS.find((l) => l.key === levelKey);
                      return (
                        <td key={i}>
                          <span
                            className="pa-cell"
                            style={{ background: level.color }}
                            title={`${material.name} ${WEEKS[i]}: ${level.label}`}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>

              {/* week names again at the bottom */}
              <tfoot>
                <tr>
                  <td />
                  {WEEKS.map((w) => (
                    <td key={w} className="pa-heat-foot">
                      {w}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Launch Visibility chart */}
        <div className="pa-card">
          <div className="pa-card-top">
            <h3>Launch Visibility (Next 12 Months)</h3>

            <div className="pa-legend">
              {SERIES.map((s) => (
                <span key={s.key}>
                  <i style={{ background: s.color }} />
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="pa-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LAUNCH_DATA} margin={{ top: 20, right: 6, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e5e8f0" strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={{ stroke: "#cfd3dc" }}
                  tick={{ fontSize: 9, fill: "#444" }}
                />
                <YAxis
                  domain={[0, 250]}
                  ticks={[0, 50, 100, 150, 200, 250]}
                  tickLine={false}
                  axisLine={false}
                  width={30}
                  tick={{ fontSize: 9, fill: "#7b8196" }}
                />
                <Tooltip cursor={{ fill: "rgba(20, 30, 70, 0.04)" }} />

                {/* "stackId" puts the 3 bars on top of each other */}
                {SERIES.map((s, index) => (
                  <Bar
                    key={s.key}
                    dataKey={s.key}
                    name={s.label}
                    stackId="a"
                    fill={s.color}
                    maxBarSize={26}
                  >
                    {/* show the total number above the LAST (top) bar only */}
                    {index === SERIES.length - 1 && (
                      <LabelList
                        dataKey="total"
                        position="top"
                        style={{ fontSize: 9, fill: "#333" }}
                      />
                    )}
                  </Bar>
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ---------- Row 2: two tables ---------- */}
      <div className="pa-row">
        <div className="pa-card">
          <h3 className="pa-table-title">Consumables Inventory</h3>
          <DataTable columns={CONSUMABLE_COLUMNS} rows={CONSUMABLES} />
        </div>

        <div className="pa-card">
          <h3 className="pa-table-title">Tools Availability</h3>
          <DataTable columns={TOOL_COLUMNS} rows={TOOLS} />
        </div>
      </div>
    </section>
  );
}
