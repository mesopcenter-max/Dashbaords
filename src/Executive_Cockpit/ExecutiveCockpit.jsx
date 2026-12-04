
// import Header from "../Components/Header/Header";
// import "./ExecutiveCockpit.css";

// function ExecutiveCockpit() {
//   const handleRefresh = () => {
//     window.location.reload();
//   };

//   const tableData = [
//     { id: 1, WO: "WO-1001", date: "03-12-2026", prediction: "Failure Expected", risk: "High" },
//     { id: 2, WO: "WO-1002", date: "03-12-2026", prediction: "Normal", risk: "Low" },
//     { id: 3, WO: "WO-1003", date: "02-12-2026", prediction: "Maintenance Required", risk: "Medium" },
//     { id: 4, WO: "WO-1004", date: "02-12-2026", prediction: "Failure Expected", risk: "High" },
//     { id: 5, WO: "WO-1005", date: "01-12-2026", prediction: "Normal", risk: "Low" },
//     { id: 6, WO: "WO-1006", date: "01-12-2026", prediction: "Maintenance Required", risk: "Medium" },
//     { id: 7, WO: "WO-1007", date: "30-11-2026", prediction: "Failure Expected", risk: "High" },
//     { id: 8, WO: "WO-1008", date: "30-11-2026", prediction: "Normal", risk: "Low" },
//     { id: 9, WO: "WO-1009", date: "29-11-2026", prediction: "Maintenance Required", risk: "Medium" },
//     { id: 10, WO: "WO-1010", date: "29-11-2026", prediction: "Normal", risk: "Low" }
//   ];

//   return (
//     <>
//       {/* <Header /> */}

//       <div className="ec-page">

//         {/* Section 1 */}
//         <div className="ec-section1">

//           <div className="ec-section1-left">
//             <div className="ec-section1-name">
//               <span className="title-text">
//                 Executive Cockpit
//               </span>
//             </div>
//           </div>

//           <div className="ec-section1-actions">

//             <button
//               className="ec-refresh-button"
//               onClick={handleRefresh}
//               title="Refresh"
//             >
//               <img
//                 src="/ExecutiveCockpit_Images/refresh_icon.svg"
//                 alt="Refresh"
//               />
//             </button>

//             <button className="ec-export-button">
//               <img
//                 src="/ExecutiveCockpit_Images/export_icon.svg"
//                 alt="Export"
//               />
//               <span>Export</span>
//             </button>

//           </div>
//         </div>

//         <div className="ec-section2">

//           <div className="card-statistics-outer">

//             <div className="card-statistics-content">

//               <div className="card-statistics-text">
//                 <div className="card-statistics-value">
//                   245
//                 </div>

//                 <div className="card-statistics-label">
//                   TOTAL ORDERS
//                 </div>
//               </div>

//               <div className="card-statistics-link">
//                 <img
//                   src="/ExecutiveCockpit_Images/total_orders_icon.svg"
//                   alt="Total Orders"
//                 />
//               </div>
//             </div>

//             <div className="card-statistics-progress">
//               <div className="card-statistics-progress-fill"></div>
//             </div>

//           </div>

//           <div className="card-statistics-outer" style={{ backgroundColor: "#E5ECF6" }}>

//             <div className="card-statistics-content">

//               <div className="card-statistics-text">
//                 <div className="card-statistics-value">
//                   95%
//                 </div>

//                 <div className="card-statistics-label">
//                   ON-TIME DELIVERY (OTD)
//                 </div>
//               </div>

//               <div className="card-statistics-link">
//                 <img
//                   src="/ExecutiveCockpit_Images/otd-icon.svg"
//                   alt="Total Orders"
//                 />
//               </div>
//             </div>

//             <div className="card-statistics-progress">
//               <div className="card-statistics-progress-fill"></div>
//             </div>

//           </div>

//           <div className="card-statistics-outer">

//             <div className="card-statistics-content">

//               <div className="card-statistics-text">
//                 <div className="card-statistics-value">
//                   91%
//                 </div>

//                 <div className="card-statistics-label">
//                   PRODUCTION
//                 </div>
//               </div>

//               <div className="card-statistics-link">
//                 <img
//                   src="/ExecutiveCockpit_Images/prod_icon.svg"
//                   alt="Total Orders"
//                 />
//               </div>
//             </div>

//             <div className="card-statistics-progress">
//               <div className="card-statistics-progress-fill"></div>
//             </div>

//           </div>

//           <div className="card-statistics-outer" style={{ backgroundColor: "#E5ECF6" }}>

//             <div className="card-statistics-content">

//               <div className="card-statistics-text">
//                 <div className="card-statistics-value">
//                   88%
//                 </div>

//                 <div className="card-statistics-label">
//                   CAPACITY UTILIZATION
//                 </div>
//               </div>

//               <div className="card-statistics-link">
//                 <img
//                   src="/ExecutiveCockpit_Images/capacity_icon.svg"
//                   alt="Total Orders"
//                 />
//               </div>
//             </div>

//             <div className="card-statistics-progress">
//               <div className="card-statistics-progress-fill"></div>
//             </div>

//           </div>
//         </div>

//         <div className="ec-section3">

//           <div className="ec-section3-sub1">

//             <div className="heading">
//               Work Order Prediction
//             </div>

//             <table className="ec-prediction-table">

//               <thead>
//                 <tr>
//                   <th>WO</th>
//                   <th>Date</th>
//                   <th>Prediction</th>
//                   <th>Risk</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {tableData.map((item) => (
//                   <tr key={item.id}>
//                     <td>{item.WO}</td>
//                     <td>{item.date}</td>
//                     <td>{item.prediction}</td>

//                     <td>
//                       <span className={`risk-badge risk-${item.risk.toLowerCase()}`}>
//                         {item.risk}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>

//             </table>

//           </div>

//         </div>

//       </div>
//     </>
//   );
// }

// export default ExecutiveCockpit;


// import { useMemo, useState } from "react";
// import "./ExecutiveCockpit.css";

// const DEFAULT_KPIS = [
//   { id: "orders", value: "245", label: "TOTAL ORDERS", progress: 50, icon: "/ExecutiveCockpit_Images/total_orders_icon.svg" },
//   { id: "otd", value: "95%", label: "ON-TIME DELIVERY (OTD)", progress: 28, icon: "/ExecutiveCockpit_Images/otd-icon.svg" },
//   { id: "prod", value: "91%", label: "PRODUCTION", progress: 50, icon: "/ExecutiveCockpit_Images/prod_icon.svg" },
//   { id: "cap", value: "88%", label: "CAPACITY UTILIZATION", progress: 50, icon: "/ExecutiveCockpit_Images/capacity_icon.svg" },
// ];

// const DEFAULT_DELIVERY_RISKS = [
//   { id: 1, wo: "FD-101", customerDate: "25-May 2026", prediction: "23-May 2026", risk: "Delayed" },
//   { id: 2, wo: "FD-102", customerDate: "25-May 2026", prediction: "25-May 2026", risk: "On-time" },
//   { id: 3, wo: "FD-103", customerDate: "27-May 2026", prediction: "27-May 2026", risk: "On-time" },
//   { id: 4, wo: "FD-104", customerDate: "29-May 2026", prediction: "28-May 2026", risk: "Delayed" },
//   { id: 5, wo: "FD-105", customerDate: "29-May 2026", prediction: "28-May 2026", risk: "At Risk" },
//   { id: 6, wo: "FD-106", customerDate: "29-May 2026", prediction: "28-May 2026", risk: "At Risk" },
// ];

// const DEFAULT_LINE_STATUS = [
//   { id: 1, name: "Planning", done: 80, total: 90, status: "On-time" },
//   { id: 2, name: "Stores Inspection", done: 70, total: 80, status: "On-time" },
//   { id: 3, name: "Raw Material Cutting", done: 65, total: 70, status: "On-time" },
//   { id: 4, name: "Forge Shop", done: 63, total: 65, status: "At Risk" },
//   { id: 5, name: "Machining", done: 51, total: 63, status: "Delayed" },
//   { id: 6, name: "Heat Treatment", done: 23, total: 51, status: "On-time" },
//   { id: 7, name: "Laboratory (Testing)", done: 23, total: 51, status: "At Risk" },
//   { id: 8, name: "Painting", done: 23, total: 51, status: "Delayed" },
//   { id: 9, name: "Assembly", done: 23, total: 51, status: "On-time" },
// ];

// const DEFAULT_LINE_PERFORMANCE = {
//   title: "Techlong – Water",
//   subtitle: "Independence 1L PET",
//   running: true,
//   labels: ["Jan 25", "Feb 25", "Mar 25", "Apr 25", "June 25", "July 25", "Aug 25", "Sept 25", "Oct 25", "Nov 25"],
//   values: [85, 84, 85.5, 85, 86, 88, 93, 94.5, 92, 92, 92.5, 92.5, 92.5, 92.5, 92.5, 92, 91.5, 91.5, 91, 91],
//   target: 87,
//   qc: { status: "Pass", lastChecked: "11:45 AM" },
//   downtimes: [
//     { id: 1, text: "Ring Rolling - Queue: 245 pcs | Wait time: 2.3 days" },
//     { id: 2, text: "Heat Treatment - Queue: 180 pcs | Wait time: 1.5 days" },
//   ],
//   metrics: [
//     { id: "ls", label: "Line Speed", value: "600 BPM", icon: "pulse" },
//     { id: "ts", label: "Target Speed", value: "600 BPM", icon: "bolt" },
//     { id: "po", label: "Planned Output", value: "16.5K Cases", icon: "bolt" },
//     { id: "ao", label: "Actual Output", value: "16.8K Cases", icon: "bolt" },
//     { id: "ac", label: "Achievement", value: "101.8% vs Plan", icon: null },
//   ],
// };

// const PERIODS = ["Last 6 Months", "Last 3 Months", "Last Month", "Last Year"];

// const statusKey = (s = "") => s.toLowerCase().replace(/[^a-z]/g, ""); 


// function KpiCard({ item, index }) {
//   return (
//     <div className={`ec-kpi ${index % 2 === 1 ? "ec-kpi--alt" : ""}`}>
//       <div className="ec-kpi__top">
//         <div>
//           <div className="ec-kpi__value">{item.value}</div>
//           <div className="ec-kpi__label">{item.label}</div>
//         </div>
//         <span className="ec-kpi__icon">
//           <img src={item.icon} alt="" />
//         </span>
//       </div>
//       <div className="ec-kpi__bar">
//         <div className="ec-kpi__bar-fill" style={{ width: `${item.progress}%` }} />
//       </div>
//     </div>
//   );
// }

// function DeliveryRiskCard({ rows }) {
//   return (
//     <section className="ec-card ec-risk">
//       <h2 className="ec-card__title">Delivery Risk Prediction</h2>
//       <div className="ec-risk__head">
//         <span>WO</span>
//         <span>Customer Date</span>
//         <span>Prediction</span>
//         <span>Risk</span>
//       </div>
//       <div className="ec-risk__list">
//         {rows.map((r) => (
//           <div className="ec-risk__row" key={r.id}>
//             <span>{r.wo}</span>
//             <span>{r.customerDate}</span>
//             <span>{r.prediction}</span>
//             <span className={`ec-tag ec-tag--${statusKey(r.risk)}`}>{r.risk}</span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// function LineStatusCard({ rows }) {
//   return (
//     <section className="ec-card ec-line">
//       <h2 className="ec-card__title">Line-Wise Status</h2>
//       <div className="ec-line__list">
//         {rows.map((r) => {
//           const pct = Math.min(100, Math.round((r.done / r.total) * 100));
//           return (
//             <div className="ec-line__row" key={r.id}>
//               <span className="ec-line__name">{r.name}</span>
//               <div className="ec-line__track" title={`${pct}%`}>
//                 <i className="seg seg--red" />
//                 <i className="seg seg--yellow" />
//                 <i className="seg seg--green" />
//                 <i className="seg seg--grey" />
//               </div>
//               <span className={`ec-line__count ec-line__count--${statusKey(r.status)}`}>
//                 {r.done}/{r.total}
//               </span>
//               <span className={`ec-tag ec-tag--${statusKey(r.status)}`}>{r.status}</span>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

// function LineChart({ labels, values, target, min = 10, max = 100 }) {
//   const W = 1000, H = 300;
//   const pad = { l: 44, r: 24, t: 14, b: 44 };
//   const iw = W - pad.l - pad.r;
//   const ih = H - pad.t - pad.b;

//   const pts = useMemo(
//     () =>
//       values.map((v, i) => [
//         pad.l + (i / (values.length - 1)) * iw,
//         pad.t + ih - ((v - min) / (max - min)) * ih,
//       ]),
//     [values, min, max] // eslint-disable-line react-hooks/exhaustive-deps
//   );

//   const path = useMemo(() => {
//     let d = `M ${pts[0][0]} ${pts[0][1]}`;
//     for (let i = 0; i < pts.length - 1; i++) {
//       const p0 = pts[i - 1] || pts[i];
//       const p1 = pts[i];
//       const p2 = pts[i + 1];
//       const p3 = pts[i + 2] || p2;
//       const c1x = p1[0] + (p2[0] - p0[0]) / 6;
//       const c1y = p1[1] + (p2[1] - p0[1]) / 6;
//       const c2x = p2[0] - (p3[0] - p1[0]) / 6;
//       const c2y = p2[1] - (p3[1] - p1[1]) / 6;
//       d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
//     }
//     return d;
//   }, [pts]);

//   const yTicks = [100, 90, 80, 60, 40, 10];
//   const yPos = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;
//   const ty = yPos(target);

//   return (
//     <svg className="ec-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line performance chart">
//       {yTicks.map((t) => (
//         <g key={t}>
//           <line x1={pad.l} x2={W - pad.r} y1={yPos(t)} y2={yPos(t)} className="ec-chart__grid" />
//           <text x={pad.l - 10} y={yPos(t) + 4} textAnchor="end" className="ec-chart__txt">{t}</text>
//         </g>
//       ))}
//       {labels.map((l, i) => {
//         const x = pad.l + (i / (labels.length - 1)) * iw;
//         return (
//           <g key={l}>
//             <line x1={x} x2={x} y1={pad.t} y2={pad.t + ih} className="ec-chart__vgrid" />
//             <text x={x} y={H - 12} textAnchor="middle" className="ec-chart__txt"
//               transform={`rotate(-12 ${x} ${H - 12})`}>{l}</text>
//           </g>
//         );
//       })}
//       <line x1={pad.l} x2={W - pad.r} y1={ty} y2={ty} className="ec-chart__target" />
//       <path d={path} className="ec-chart__line" />
//       {pts.map(([x, y], i) => (
//         <circle key={i} cx={x} cy={y} r="5" className="ec-chart__dot" />
//       ))}
//     </svg>
//   );
// }

// function MetricIcon({ type }) {
//   if (type === "pulse")
//     return (
//       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <polyline points="2 12 6 12 9 4 15 20 18 12 22 12" />
//       </svg>
//     );
//   if (type === "bolt")
//     return (
//       <svg width="14" height="16" viewBox="0 0 24 24" fill="#16a34a"><path d="M13 2 4 14h6l-1 8 9-12h-6z" /></svg>
//     );
//   return null;
// }

// function LinePerformanceCard({ data }) {
//   const [period, setPeriod] = useState(PERIODS[0]);
//   return (
//     <section className="ec-card ec-perf">
//       <div className="ec-perf__head">
//         <div>
//           <h2 className="ec-card__title ec-perf__title">{data.title}</h2>
//           <p className="ec-perf__sub">{data.subtitle}</p>
//         </div>
//         <div className="ec-perf__controls">
//           {data.running && (
//             <span className="ec-running">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                 <rect x="3" y="3" width="18" height="18" rx="3" /><path d="m8 12 3 3 5-6" />
//               </svg>
//               Running
//             </span>
//           )}
//           <select className="ec-select" value={period} onChange={(e) => setPeriod(e.target.value)}>
//             {PERIODS.map((p) => <option key={p}>{p}</option>)}
//           </select>
//         </div>
//       </div>

//       <LineChart labels={data.labels} values={data.values} target={data.target} />

//       <div className="ec-perf__info">
//         <div className="ec-perf__qc">
//           <h4 className="ec-green">QC Status</h4>
//           <p>{data.qc.status}</p>
//           <p className="ec-muted">Last checked: {data.qc.lastChecked}</p>
//         </div>
//         <div className="ec-perf__down">
//           <h4 className="ec-red">Top Downtimes</h4>
//           {data.downtimes.map((d, i) => (
//             <p key={d.id}>{i + 1}. {d.text}</p>
//           ))}
//         </div>
//       </div>

//       <div className="ec-metrics">
//         {data.metrics.map((m) => (
//           <div className="ec-metric" key={m.id}>
//             <div className="ec-metric__label">{m.label}</div>
//             <div className="ec-metric__value">
//               {m.value} <MetricIcon type={m.icon} />
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


// function ExecutiveCockpit({
//   kpis = DEFAULT_KPIS,
//   deliveryRisks = DEFAULT_DELIVERY_RISKS,
//   lineStatus = DEFAULT_LINE_STATUS,
//   linePerformance = DEFAULT_LINE_PERFORMANCE,
//   onRefresh = () => window.location.reload(),
//   onExport = () => {},
// }) {
//   return (
//     <div className="ec-page">
//       {/* Breadcrumb + actions */}
//       <div className="ec-topbar">
//         <div className="ec-crumb">
//           <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//             <path d="M3 11 12 3l9 8" /><path d="M5 10v10h14V10" />
//           </svg>
//           <span className="ec-crumb__sep">›</span>
//           <span className="ec-crumb__current">Executive Cockpit</span>
//         </div>
//         <div className="ec-actions">
//           <button className="ec-btn ec-btn--icon" onClick={onRefresh} title="Refresh" aria-label="Refresh">
//             <img src="/ExecutiveCockpit_Images/refresh_icon.svg" alt="" />
//           </button>
//           <button className="ec-btn ec-btn--export" onClick={onExport}>
//             <img src="/ExecutiveCockpit_Images/export_icon.svg" alt="" />
//             <span>Export</span>
//           </button>
//         </div>
//       </div>

//       {/* KPI cards */}
//       <div className="ec-kpis">
//         {kpis.map((k, i) => <KpiCard key={k.id} item={k} index={i} />)}
//       </div>

//       {/* Risk + line status */}
//       <div className="ec-grid2">
//         <DeliveryRiskCard rows={deliveryRisks} />
//         <LineStatusCard rows={lineStatus} />
//       </div>

//       {/* Line performance */}
//       <LinePerformanceCard data={linePerformance} />
//     </div>
//   );
// }

// export default ExecutiveCockpit;  


import "./ExecutiveCockpit.css";
import Header from "../Components/Header/Header";
/* ---------- Sample data: replace with your API response ---------- */
const kpis = [
  { value: "245", label: "TOTAL ORDERS", icon: "total_orders_icon.svg", progress: 50 },
  { value: "95%", label: "ON-TIME DELIVERY (OTD)", icon: "otd-icon.svg", progress: 28 },
  { value: "91%", label: "PRODUCTION", icon: "prod_icon.svg", progress: 50 },
  { value: "88%", label: "CAPACITY UTILIZATION", icon: "capacity_icon.svg", progress: 50 },
];

const deliveryRisks = [
  { wo: "FD-101", customerDate: "25-May 2026", prediction: "23-May 2026", risk: "Delayed" },
  { wo: "FD-102", customerDate: "25-May 2026", prediction: "25-May 2026", risk: "On-time" },
  { wo: "FD-103", customerDate: "27-May 2026", prediction: "27-May 2026", risk: "On-time" },
  { wo: "FD-104", customerDate: "29-May 2026", prediction: "28-May 2026", risk: "Delayed" },
  { wo: "FD-105", customerDate: "29-May 2026", prediction: "28-May 2026", risk: "At Risk" },
  { wo: "FD-106", customerDate: "29-May 2026", prediction: "28-May 2026", risk: "At Risk" },
];

const lineStatus = [
  { name: "Planning", count: "80/90", status: "On-time" },
  { name: "Stores Inspection", count: "70/80", status: "On-time" },
  { name: "Raw Material Cutting", count: "65/70", status: "On-time" },
  { name: "Forge Shop", count: "63/65", status: "At Risk" },
  { name: "Machining", count: "51/63", status: "Delayed" },
  { name: "Heat Treatment", count: "23/51", status: "On-time" },
  { name: "Laboratory (Testing)", count: "23/51", status: "At Risk" },
  { name: "Painting", count: "23/51", status: "Delayed" },
  { name: "Assembly", count: "23/51", status: "On-time" },
];

const performance = {
  title: "Techlong – Water",
  subtitle: "Independence 1L PET",
  labels: ["Jan 25", "Feb 25", "Mar 25", "Apr 25", "June 25", "July 25", "Aug 25", "Sept 25", "Oct 25", "Nov 25"],
  values: [85, 84, 85, 85, 86, 88, 93, 94, 92, 92, 92, 92, 92, 92, 92, 92, 91, 91, 91],
  target: 87,
  qcStatus: "Pass",
  qcTime: "11:45 AM",
  downtimes: [
    "Ring Rolling - Queue: 245 pcs | Wait time: 2.3 days",
    "Heat Treatment - Queue: 180 pcs | Wait time: 1.5 days",
  ],
  metrics: [
    { label: "Line Speed", value: "600 BPM" },
    { label: "Target Speed", value: "600 BPM" },
    { label: "Planned Output", value: "16.5K Cases" },
    { label: "Actual Output", value: "16.8K Cases" },
    { label: "Achievement", value: "101.8% vs Plan" },
  ],
};

const cls = (s) => s.toLowerCase().replace(/[^a-z]/g, "");

/* ---------- Simple SVG line chart ---------- */
function Chart({ values, labels, target }) {
  const W = 1000, H = 260, L = 40, R = 20, T = 10, B = 36;
  const x = (i) => L + (i / (values.length - 1)) * (W - L - R);
  const y = (v) => T + (H - T - B) * (1 - (v - 10) / 90);
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  return (
    <svg className="ec-chart" viewBox={`0 0 ${W} ${H}`}>
      {[100, 90, 80, 60, 40, 10].map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} className="grid" />
          <text x={L - 8} y={y(t) + 4} textAnchor="end">{t}</text>
        </g>
      ))}
      {labels.map((l, i) => (
        <text key={l} x={L + (i / (labels.length - 1)) * (W - L - R)} y={H - 10} textAnchor="middle">{l}</text>
      ))}
      <line x1={L} x2={W - R} y1={y(target)} y2={y(target)} className="target" />
      <polyline points={points} className="line" />
      {values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4" className="dot" />)}
    </svg>
  );
}

/* ---------- Page ---------- */
function ExecutiveCockpit() {
  return (
    <>

    <Header />
        <div className="ec-page">

      
      <div className="ec-topbar">
        <div className="ec-title">Executive Cockpit</div>
        <div className="ec-actions">
          <button className="ec-btn" onClick={() => window.location.reload()} title="Refresh">
            <img src="/ExecutiveCockpit_Images/refresh_icon.svg" alt="Refresh" />
          </button>
          <button className="ec-btn ec-btn-export">
            <img src="/ExecutiveCockpit_Images/export_icon.svg" alt="" />
            Export
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="ec-kpis">
        {kpis.map((k) => (  
          <div className="ec-kpi" key={k.label}>
            <div className="ec-kpi-top">
              <div>
                <div className="ec-kpi-value">{k.value}</div>
                <div className="ec-kpi-label">{k.label}</div>
              </div>
              <span className="ec-kpi-icon">
                <img src={`/ExecutiveCockpit_Images/${k.icon}`} alt="" />
              </span>
            </div>
            <div className="ec-bar"><div style={{ width: `${k.progress}%` }} /></div>
          </div>
        ))}
      </div>

      {/* Risk + Line status */}
      <div className="ec-row">
        <div className="ec-card">
          <h3>Delivery Risk Prediction</h3>
          <div className="ec-risk-head">
            <span>WO</span><span>Customer Date</span><span>Prediction</span><span>Risk</span>
          </div>
          <div className="ec-risk-list">
            {deliveryRisks.map((r, i) => (
              <div className="ec-risk-item" key={i}>
                <span>{r.wo}</span>
                <span>{r.customerDate}</span>
                <span>{r.prediction}</span>
                <span className={`ec-tag ${cls(r.risk)}`}>{r.risk}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ec-card">
          <h3>Line-Wise Status</h3>
          {lineStatus.map((l) => (
            <div className="ec-line" key={l.name}>
              <span>{l.name}</span>
              <div className="ec-track"><i /><i /><i /><i /></div>
              <b className={cls(l.status)}>{l.count}</b>
              <span className={`ec-tag ${cls(l.status)}`}>{l.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Performance */}
      <div className="ec-card">
        <div className="ec-perf-head">
          <div>
            <h3>{performance.title}</h3>
            <em>{performance.subtitle}</em>
          </div>
          <div className="ec-perf-right">
            <span className="ec-running">✔ Running</span>
            <select>
              <option>Last 6 Months</option>
              <option>Last 3 Months</option>
              <option>Last Year</option>
            </select>
          </div>
        </div>

        <Chart values={performance.values} labels={performance.labels} target={performance.target} />

        <div className="ec-info">
          <div>
            <h4 className="green">QC Status</h4>
            <p>{performance.qcStatus}</p>
            <p className="muted">Last checked: {performance.qcTime}</p>
          </div>
          <div>
            <h4 className="red">Top Downtimes</h4>
            {performance.downtimes.map((d, i) => <p key={i}>{i + 1}. {d}</p>)}
          </div>
        </div>

        <div className="ec-metrics">
          {performance.metrics.map((m) => (
            <div className="ec-metric" key={m.label}>
              <div>{m.label}</div>
              <b>{m.value}</b>
            </div>
          ))}
        </div>
      </div>

    </div>
    </>

  );
}

export default ExecutiveCockpit;