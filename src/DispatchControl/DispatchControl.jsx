import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./DispatchControl.css";

/* =========================================================
   STEP 1 — DATA
   Everything on the screen comes from these arrays / lists.
   Later you can replace them with data from your API.
========================================================= */

const PAGE_SIZE = 4; // rows shown per page in the table

const PERIODS = ["Daily Review", "Weekly Review", "Monthly Review"];

const SHIFTS = ["Shift I(7:00 - 15:00)", "Shift II(15:00 - 23:00)", "Shift III(23:00 - 7:00)"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/* Bar chart: one object per day.
   standard = light bar, critical = thin dark line on top of the bar */
const TREND = [
  { day: "D1", standard: 50, critical: 3 },
  { day: "D3", standard: 70, critical: 3 },
  { day: "D5", standard: 96, critical: 3 },
  { day: "D7", standard: 82, critical: 3 },
  { day: "D9", standard: 115, critical: 3 },
  { day: "D11", standard: 102, critical: 3 },
];

/* Donut chart: one object per slice (the legend uses the same order) */
const MIX = [
  { name: "Standard Logistics", value: 3500, color: "#0a84c8" },
  { name: "Express Delivery", value: 2900, color: "#101828" },
  { name: "Internal Transfer", value: 6000, color: "#cdd5df" },
];

/* Table rows: one object per row */
const ITEMS = [
  { id: 1, jobId: "JB-24-01", part: "Titanium Alloy Housing A1", spec: "Industrial Grade Grade 5", qty: 24, customer: "Nordic Dynamics", project: "Arctic-X", completed: "Oct 24, 2024", status: "Completed" },
  { id: 2, jobId: "JB-24-04", part: "Reinforced Gasket Set (14\")", spec: "Marine Specification", qty: 150, customer: "Global Logistics Co.", project: "Vanguard- 8", completed: "Oct 24, 2024", status: "Completed" },
  { id: 3, jobId: "JB-24-12", part: "Precision Calibrated Sensor", spec: "Optic-H Resolution", qty: 8, customer: "AeroTech Systems", project: "Horizon- 9", completed: "Oct 23, 2024", status: "Completed" },
  { id: 4, jobId: "JB-24-15", part: "Cast Iron Engine Block", spec: "Series 5000 Hybrid", qty: 2, customer: "Heavy Industries NV", project: "GenPulse", completed: "Oct 23, 2024", status: "Completed" },
  { id: 5, jobId: "JB-24-18", part: "Hydraulic Pump Assembly", spec: "Series 200", qty: 12, customer: "Nordic Dynamics", project: "Arctic-X", completed: "Oct 22, 2024", status: "Completed" },
  { id: 6, jobId: "JB-24-21", part: "Stainless Valve Body", spec: "Grade 316", qty: 40, customer: "Global Logistics Co.", project: "Vanguard- 8", completed: "Oct 22, 2024", status: "Completed" },
  { id: 7, jobId: "JB-24-23", part: "Turbine Blade Set", spec: "Stage 2", qty: 18, customer: "AeroTech Systems", project: "Horizon- 9", completed: "Oct 21, 2024", status: "Completed" },
  { id: 8, jobId: "JB-24-27", part: "Alloy Drive Shaft", spec: "Heavy Duty", qty: 6, customer: "Heavy Industries NV", project: "GenPulse", completed: "Oct 21, 2024", status: "Completed" },
  { id: 9, jobId: "JB-24-30", part: "Bearing Housing Kit", spec: "Precision", qty: 60, customer: "Nordic Dynamics", project: "Arctic-X", completed: "Oct 20, 2024", status: "Completed" },
  { id: 10, jobId: "JB-24-33", part: "Compressor Casing", spec: "Type C", qty: 4, customer: "AeroTech Systems", project: "Horizon- 9", completed: "Oct 20, 2024", status: "Completed" },
];

/* Build the dropdown options from the table data
   (unique projects and unique customers) */
const PROJECTS = [...new Set(ITEMS.map((i) => i.project))];
const CUSTOMERS = [...new Set(ITEMS.map((i) => i.customer))];

// makes 4 -> "04"
const pad2 = (n) => String(n).padStart(2, "0");

/* =========================================================
   STEP 2 — THE SCREEN
========================================================= */
export default function DispatchControl() {
  /* ----- STATE: values that change while the user clicks ----- */
  const [items, setItems] = useState(ITEMS); // table data
  const [project, setProject] = useState("All Active Projects");
  const [customer, setCustomer] = useState("All Customers");
  const [shift, setShift] = useState(SHIFTS[0]);
  const [period, setPeriod] = useState("Daily Review");
  const [trendMonth, setTrendMonth] = useState("November");
  const [mixMonth, setMixMonth] = useState("November");
  const [page, setPage] = useState(1);

  /* ----- FILTER: keep only rows matching the two dropdowns ----- */
  const filtered = items.filter((row) => {
    const projectOk = project === "All Active Projects" || row.project === project;
    const customerOk = customer === "All Customers" || row.customer === customer;
    return projectOk && customerOk;
  });

  /* ----- PAGINATION: cut the filtered list into pages ----- */
  const totalRows = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(start, start + PAGE_SIZE);
  const rangeStart = totalRows === 0 ? 0 : start + 1;
  const rangeEnd = Math.min(start + PAGE_SIZE, totalRows);

  /* ----- DONUT: total units shown in the centre ----- */
  const totalUnits = MIX.reduce((sum, slice) => sum + slice.value, 0);
  const totalLabel = `${(totalUnits / 1000).toFixed(1)}k`; // 12400 -> "12.4k"

  /* ----- ACTIONS ----- */

  // when a filter changes, go back to page 1
  const changeProject = (value) => {
    setProject(value);
    setPage(1);
  };
  const changeCustomer = (value) => {
    setCustomer(value);
    setPage(1);
  };

  // "Dispatch" button: mark that row as dispatched
  const dispatchItem = (id) => {
    setItems(items.map((row) => (row.id === id ? { ...row, status: "Dispatched" } : row)));
  };

  // "Export Data" button: download the filtered rows as a CSV file
  const exportData = () => {
    const header = ["Job ID", "Part", "Description", "Qty", "Customer", "Project", "Completed", "Status"];
    const lines = filtered.map((r) =>
      [r.jobId, r.part, r.spec, r.qty, r.customer, r.project, r.completed, r.status]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ready-for-dispatch.csv";
    link.click();
  };

  /* =========================================================
     STEP 3 — WHAT IS DRAWN ON THE PAGE
  ========================================================= */
  return (
    <section className="dp-page">
      {/* ---------- Header ---------- */}
      <div className="dp-head">
        <h2 className="dp-title">DISPATCH - Dispatch Control</h2>
        <p className="dp-subtitle">
          Click any work center above to see individual machine-level details
        </p>
      </div>

      {/* ---------- Filter bar ---------- */}
      <div className="dp-filters">
        <div className="dp-filters-left">
          <label className="dp-select dp-select-wide">
            <span>📁</span>
            <select value={project} onChange={(e) => changeProject(e.target.value)}>
              <option className="dp-options">All Active Projects</option>
              {PROJECTS.map((p) => (
                <option className="dp-options" key={p}>{p}</option>
              ))}
            </select>
          </label>

          <label className="dp-select dp-select-wide">
            <span>👥</span>
            <select value={customer} onChange={(e) => changeCustomer(e.target.value)}>
              <option className="dp-options" >All Customers</option>
              {CUSTOMERS.map((c) => (
                <option className="dp-options" key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="dp-shift">
            <b>SHIFT</b>
            <select value={shift} onChange={(e) => setShift(e.target.value)}>
              {SHIFTS.map((s) => (
                <option className="dp-options" key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="dp-period">
          <span>Reporting Period</span>
          <div className="dp-period-buttons">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                className={period === p ? "dp-period-active" : ""}
                onClick={() => setPeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Two charts side by side ---------- */}
      <div className="dp-charts">
        {/* Left: bar chart */}
        <div className="dp-card">
          <div className="dp-card-top">
            <div>
              <h3>Pending Dispatch Trend</h3>
              <p className="dp-card-note">Real-time volume tracking by priority</p>
            </div>

            <div className="dp-card-tools">
              <span className="dp-legend">
                <i style={{ background: "#0a84c8" }} /> Critical Path
              </span>
              <span className="dp-legend">
                <i style={{ background: "#cdd5df" }} /> Standard
              </span>
              <select
                className="dp-month"
                value={trendMonth}
                onChange={(e) => setTrendMonth(e.target.value)}
              >
                {MONTHS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="dp-bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TREND} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e5e8f0" strokeDasharray="3 3" />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={{ stroke: "#cfd3dc" }}
                  tick={{ fontSize: 10, fill: "#444" }}
                />
                <YAxis
                  domain={[0, 150]}
                  ticks={[0, 50, 100, 150]}
                  tickLine={false}
                  axisLine={false}
                  width={30}
                  tick={{ fontSize: 9, fill: "#7b8196" }}
                />
                <Tooltip cursor={{ fill: "rgba(20, 30, 70, 0.04)" }} />

                {/* "stackId" puts the two bars on top of each other */}
                <Bar dataKey="standard" name="Standard" stackId="a" fill="#e3effa" maxBarSize={38} />
                <Bar
                  dataKey="critical"
                  name="Critical Path"
                  stackId="a"
                  fill="#0a84c8"
                  maxBarSize={38}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="dp-cycle">{trendMonth.toUpperCase()} OPERATIONS CYCLE</p>
        </div>

        {/* Right: donut chart */}
        <div className="dp-card">
          <div className="dp-card-top">
            <div>
              <h3>Dispatch Mix</h3>
              <p className="dp-card-note">Categorical breakdown of total volume</p>
            </div>

            <select
              className="dp-month"
              value={mixMonth}
              onChange={(e) => setMixMonth(e.target.value)}
            >
              {MONTHS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="dp-donut">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                {/* startAngle 180 -> 540 starts at 9 o'clock and goes round */}
                <Pie
                  data={MIX}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="68%"
                  outerRadius="100%"
                  startAngle={180}
                  endAngle={540}
                  stroke="#fff"
                  strokeWidth={2}
                >
                  {MIX.map((slice) => (
                    <Cell key={slice.name} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            {/* Text in the middle of the donut */}
            <div className="dp-donut-center">
              <b>{totalLabel}</b>
              <span>TOTAL UNITS</span>
            </div>
          </div>

          <div className="dp-donut-legend">
            {MIX.map((slice) => (
              <span key={slice.name}>
                <i style={{ background: slice.color }} />
                {slice.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Ready for Dispatch table ---------- */}
      <div className="dp-card dp-table-card">
        <div className="dp-card-top">
          <div>
            <h3>Ready for Dispatch</h3>
            <p className="dp-card-note">
              Inventory items tagged as completed but awaiting transport
            </p>
          </div>

          <button type="button" className="dp-export" onClick={exportData}>
            ⬇ Export Data
          </button>
        </div>

        <div className="dp-table-scroll">
          <table className="dp-table">
            <thead>
              <tr>
                <th>JOB ID</th>
                <th>PART/DESCRIPTION</th>
                <th>QTY</th>
                <th>CUSTOMER</th>
                <th>PROJECT</th>
                <th>COMPLETED</th>
                <th>STATUS</th>
                <th className="dp-right">ACTION</th>
              </tr>
            </thead>

            <tbody>
              {/* message when the filters return nothing */}
              {pageRows.length === 0 && (
                <tr>
                  <td colSpan={8} className="dp-empty">
                    No items found.
                  </td>
                </tr>
              )}

              {/* one <tr> per row of data */}
              {pageRows.map((row) => (
                <tr key={row.id}>
                  <td className="dp-job">{row.jobId}</td>

                  <td>
                    <div className="dp-part">{row.part}</div>
                    <div className="dp-spec">{row.spec}</div>
                  </td>

                  <td>
                    <span className="dp-qty">{row.qty}</span>
                  </td>

                  <td className="dp-customer">{row.customer}</td>

                  <td>
                    <span className="dp-project">{row.project}</span>
                  </td>

                  <td className="dp-date">{row.completed}</td>

                  <td>
                    <span
                      className={`dp-status ${
                        row.status === "Completed" ? "dp-status-done" : "dp-status-sent"
                      }`}
                    >
                      <i />
                      {row.status}
                    </span>
                  </td>

                  <td className="dp-right">
                    <button
                      type="button"
                      className="dp-dispatch-btn"
                      disabled={row.status === "Dispatched"}
                      onClick={() => dispatchItem(row.id)}
                    >
                      {row.status === "Dispatched" ? "Sent" : "Dispatch"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="dp-pagination">
          <button type="button" disabled={page === 1} onClick={() => setPage(1)}>
            ⏮
          </button>
          <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
            ⏪
          </button>

          <span>
            {totalRows === 0 ? "0 records" : `${rangeStart} to ${pad2(rangeEnd)} of ${totalRows}`}
          </span>

          <button type="button" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
            ⏩
          </button>
          <button type="button" disabled={page === totalPages} onClick={() => setPage(totalPages)}>
            ⏭
          </button>
        </div>
      </div>
    </section>
  );
}
