import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./ManagementReview.css";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";

/* =========================================
   CONSTANTS
========================================= */

const PAGE_SIZE = 5; // rows per page (change as needed)
const CURRENT_USER = "Cooper"; // default commenter name (replace with logged-in user)

const SHIFTS = ["All", "Shift A", "Shift B", "Shift C"];
const PERIODS = ["Daily Review", "Weekly Review", "Monthly Review"];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MON_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVELS = ["Low", "Medium", "Critical"];

const ISSUE_TYPES = [
  "Machine Breakdown",
  "Material Delay",
  "Quality",
  "Process Improvement",
  "Maintenance",
  "Safety",
  "Decision",
];

/* ---------- KPI cards (values change with the reporting period) ---------- */
const KPI_CARDS = [
  {
    key: "otd",
    label: "OTD (Current)",
    tone: "blue",
    icon: "/Management_Review/otc_current_icon.svg",
  },
  {
    key: "delayed",
    label: "Delayed Orders",
    tone: "purple",
    icon: "/Management_Review/delayed_orders_icon.svg",
  },
  {
    key: "oee",
    label: "OEE",
    tone: "blue",
    icon: "/Management_Review/oee_icon.svg",
  },
  {
    key: "wip",
    label: "Work In Progress",
    tone: "purple",
    icon: "/Management_Review/work_progress_icon.svg",
  },
];

const KPI_VALUES = {
  "Daily Review": {
    otd: { value: "96%", progress: 55 },
    delayed: { value: "12", progress: 28 },
    oee: { value: "78%", progress: 52 },
    wip: { value: "1,250", progress: 62 },
  },
  "Weekly Review": {
    otd: { value: "93%", progress: 50 },
    delayed: { value: "31", progress: 45 },
    oee: { value: "75%", progress: 48 },
    wip: { value: "6,420", progress: 70 },
  },
  "Monthly Review": {
    otd: { value: "91%", progress: 47 },
    delayed: { value: "74", progress: 60 },
    oee: { value: "73%", progress: 44 },
    wip: { value: "26,800", progress: 78 },
  },
};

/* ---------- Orders (proper object format, ISO dates) ---------- */
const ORDERS = [
  {
    id: 1,
    orderNo: "FD-101",
    receivedType: "Planning / Turbine Disc A",
    customer: "ISRO",
    customerName: "Indian Space Research Org",
    customerCode: "ISRO",
    operationDate: "2026-05-03",
    dueDate: "2026-05-05",
    progress: 70,
    qty: 63,
    plannedQty: 100,
    yieldPct: 98.2,
    priority: "Critical Path",
    facility: "Bengaluru (H-12)",
    phase: "Heat Treatment",
    nextPhase: "Quality Inspection",
    endCustomer: "HAL",
    status: "ON-TIME",
    prediction: { label: "Likely On-Time", tone: "ok" },
    shift: "Shift A",
  },
  {
    id: 2,
    orderNo: "FD-102",
    receivedType: "Inspection / Compressor Blade",
    customer: "HAL NASIK",
    customerName: "Hindustan Aeronautics Ltd, Nasik",
    customerCode: "HAL",
    operationDate: "2026-05-03",
    dueDate: "2026-05-10",
    progress: 25,
    qty: 230,
    plannedQty: 600,
    yieldPct: 91.4,
    priority: "High",
    facility: "Nasik (N-04)",
    phase: "Dimensional Inspection",
    nextPhase: "Surface Treatment",
    endCustomer: "HAL",
    status: "DELAYED",
    prediction: { label: "Potential Delay", tone: "bad" },
    shift: "Shift B",
  },
  {
    id: 3,
    orderNo: "FD-103",
    receivedType: "RM Cutting / Fan Shaft",
    customer: "DRDO",
    customerName: "Defence R&D Organisation",
    customerCode: "DRDO",
    operationDate: "2026-05-03",
    dueDate: "2026-05-12",
    progress: 90,
    qty: 120,
    plannedQty: 130,
    yieldPct: 96.7,
    priority: "Normal",
    facility: "Hyderabad (D-07)",
    phase: "RM Cutting",
    nextPhase: "Rough Machining",
    endCustomer: "HAL",
    status: "ON-TIME",
    prediction: { label: "At Risk", tone: "warn" },
    shift: "Shift C",
  },
  {
    id: 4,
    orderNo: "FD-104",
    receivedType: "Forging / Compressor Disc",
    customer: "BEL",
    customerName: "Bharat Electronics Ltd",
    customerCode: "BEL",
    operationDate: "2026-05-06",
    dueDate: "2026-05-14",
    progress: 55,
    qty: 88,
    plannedQty: 160,
    yieldPct: 97.5,
    priority: "Normal",
    facility: "Bengaluru (H-12)",
    phase: "Forging",
    nextPhase: "Heat Treatment",
    endCustomer: "GE",
    status: "ON-TIME",
    prediction: { label: "Likely On-Time", tone: "ok" },
    shift: "Shift A",
  },
  {
    id: 5,
    orderNo: "FD-105",
    receivedType: "Ring Rolling / Casing Ring",
    customer: "HAL Koraput",
    customerName: "Hindustan Aeronautics Ltd, Koraput",
    customerCode: "HAL",
    operationDate: "2026-05-07",
    dueDate: "2026-05-11",
    progress: 30,
    qty: 150,
    plannedQty: 500,
    yieldPct: 89.9,
    priority: "Critical Path",
    facility: "Koraput (K-02)",
    phase: "Ring Rolling",
    nextPhase: "Heat Treatment",
    endCustomer: "HAL",
    status: "DELAYED",
    prediction: { label: "Potential Delay", tone: "bad" },
    shift: "Shift B",
  },
  {
    id: 6,
    orderNo: "FD-106",
    receivedType: "Heat Treatment / Turbine Shaft",
    customer: "ISRO",
    customerName: "Indian Space Research Org",
    customerCode: "ISRO",
    operationDate: "2026-05-08",
    dueDate: "2026-05-16",
    progress: 45,
    qty: 74,
    plannedQty: 165,
    yieldPct: 95.1,
    priority: "High",
    facility: "Bengaluru (H-12)",
    phase: "Heat Treatment",
    nextPhase: "Finish Machining",
    endCustomer: "ISRO",
    status: "ON-TIME",
    prediction: { label: "At Risk", tone: "warn" },
    shift: "Shift C",
  },
  {
    id: 7,
    orderNo: "FD-107",
    receivedType: "Machining / Blade Root",
    customer: "DRDO",
    customerName: "Defence R&D Organisation",
    customerCode: "DRDO",
    operationDate: "2026-05-10",
    dueDate: "2026-05-18",
    progress: 80,
    qty: 310,
    plannedQty: 390,
    yieldPct: 98.8,
    priority: "Normal",
    facility: "Hyderabad (D-07)",
    phase: "Finish Machining",
    nextPhase: "Quality Inspection",
    endCustomer: "DRDO",
    status: "ON-TIME",
    prediction: { label: "Likely On-Time", tone: "ok" },
    shift: "Shift A",
  },
  {
    id: 8,
    orderNo: "FD-108",
    receivedType: "Inspection / Nozzle Guide Vane",
    customer: "BEL",
    customerName: "Bharat Electronics Ltd",
    customerCode: "BEL",
    operationDate: "2026-05-12",
    dueDate: "2026-05-19",
    progress: 65,
    qty: 96,
    plannedQty: 150,
    yieldPct: 97.9,
    priority: "Low",
    facility: "Bengaluru (H-12)",
    phase: "Final Inspection",
    nextPhase: "Packing",
    endCustomer: "HAL",
    status: "ON-TIME",
    prediction: { label: "Likely On-Time", tone: "ok" },
    shift: "Shift B",
  },
  {
    id: 9,
    orderNo: "FD-109",
    receivedType: "Planning / Combustor Liner",
    customer: "HAL NASIK",
    customerName: "Hindustan Aeronautics Ltd, Nasik",
    customerCode: "HAL",
    operationDate: "2026-05-14",
    dueDate: "2026-05-21",
    progress: 20,
    qty: 180,
    plannedQty: 900,
    yieldPct: 93.2,
    priority: "High",
    facility: "Nasik (N-04)",
    phase: "Planning",
    nextPhase: "RM Cutting",
    endCustomer: "HAL",
    status: "ON-TIME",
    prediction: { label: "At Risk", tone: "warn" },
    shift: "Shift C",
  },
  {
    id: 10,
    orderNo: "FD-110",
    receivedType: "RM Cutting / Landing Gear Pin",
    customer: "ISRO",
    customerName: "Indian Space Research Org",
    customerCode: "ISRO",
    operationDate: "2026-05-16",
    dueDate: "2026-05-24",
    progress: 95,
    qty: 42,
    plannedQty: 45,
    yieldPct: 99.1,
    priority: "Low",
    facility: "Bengaluru (H-12)",
    phase: "Packing",
    nextPhase: "Dispatch",
    endCustomer: "ISRO",
    status: "ON-TIME",
    prediction: { label: "Likely On-Time", tone: "ok" },
    shift: "Shift A",
  },
  {
    id: 11,
    orderNo: "FD-111",
    receivedType: "Forging / Engine Mount",
    customer: "GE",
    customerName: "GE Aerospace",
    customerCode: "GE",
    operationDate: "2026-05-22",
    dueDate: "2026-05-28",
    progress: 10,
    qty: 205,
    plannedQty: 2000,
    yieldPct: 90.3,
    priority: "Critical Path",
    facility: "Bengaluru (H-12)",
    phase: "Forging",
    nextPhase: "Heat Treatment",
    endCustomer: "GE",
    status: "DELAYED",
    prediction: { label: "Potential Delay", tone: "bad" },
    shift: "Shift B",
  },
  {
    id: 12,
    orderNo: "FD-112",
    receivedType: "Machining / Gear Housing",
    customer: "DRDO",
    customerName: "Defence R&D Organisation",
    customerCode: "DRDO",
    operationDate: "2026-05-24",
    dueDate: "2026-05-30",
    progress: 15,
    qty: 66,
    plannedQty: 440,
    yieldPct: 94.6,
    priority: "Normal",
    facility: "Hyderabad (D-07)",
    phase: "Rough Machining",
    nextPhase: "Heat Treatment",
    endCustomer: "DRDO",
    status: "ON-TIME",
    prediction: { label: "Likely On-Time", tone: "ok" },
    shift: "Shift C",
  },
];

/* ---------- Issues (with type + detail data for the popup) ---------- */
const ISSUES = [
  {
    id: 1,
    code: "RR-742",
    text: "Ring Rolling machine breakdown",
    level: "Critical",
    type: "Machine Breakdown",
    narrative:
      "Main hydraulic seal failure detected on the primary press during Shift A operations. The failure caused an immediate pressure drop, triggering an automated safety shutdown. Operational logs indicate a gradual pressure variance starting at 08:45 AM. Maintenance crews have identified the specific seal type (Part #HS-902). A replacement part has been expedited from the regional inventory hub and is currently in transit via priority dispatch.",
    activity: {
      name: "John Smith",
      role: "Lead Technician",
      since: "10:15 AM",
      task: "Spare Part Verification & Surface Prep",
    },
    resolution: { hours: "03:45", expected: "Today, 04:30 PM", progress: 45 },
  },
  {
    id: 2,
    code: "HT-318",
    text: "Heat Treatment queue buildup",
    level: "Medium",
    type: "Process Improvement",
    narrative:
      "Furnace 2 has accumulated a queue of 14 loads because of a delayed soak-cycle completion on the previous batch. Downstream machining is starting to wait for treated rings. Planning is re-sequencing loads by due date and has requested an additional furnace slot on the second shift.",
    activity: {
      name: "Priya Nair",
      role: "Production Planner",
      since: "09:30 AM",
      task: "Load Re-sequencing & Furnace Slot Review",
    },
    resolution: { hours: "06:00", expected: "Today, 08:00 PM", progress: 30 },
  },
  {
    id: 3,
    code: "RM-221",
    text: "Raw material supplier delay",
    level: "Low",
    type: "Material Delay",
    narrative:
      "The supplier has informed us that the dispatch of the nickel alloy bars is delayed by one day because of a transport hold-up. Current stock covers the next two shifts, so there is no production impact yet.",
    activity: {
      name: "Arjun Mehta",
      role: "Procurement Lead",
      since: "11:00 AM",
      task: "Supplier Follow-up & Alternate Sourcing",
    },
    resolution: { hours: "24:00", expected: "Tomorrow, 11:00 AM", progress: 20 },
  },
  {
    id: 4,
    code: "RM-224",
    text: "Raw material supplier delay",
    level: "Medium",
    type: "Material Delay",
    narrative:
      "Titanium bar stock for the upcoming forging batch has not arrived at the planned time. The supplier cites a mill rescheduling. Buffer stock is limited and two orders may be affected if the material is not received within the day.",
    activity: {
      name: "Sana Khan",
      role: "Purchase Executive",
      since: "10:45 AM",
      task: "Expedite Request & Stock Reallocation",
    },
    resolution: { hours: "12:00", expected: "Today, 11:30 PM", progress: 35 },
  },
  {
    id: 5,
    code: "HT-325",
    text: "Optimize Heat Treatment cycle time",
    level: "Low",
    type: "Process Improvement",
    narrative:
      "Review of the last 30 days shows the soak and cooling stages running longer than the qualified minimum. A trial with a revised ramp profile is proposed to cut total cycle time without affecting metallurgical results.",
    activity: {
      name: "Rahul Verma",
      role: "Process Engineer",
      since: "09:00 AM",
      task: "Trial Plan Preparation & Approval",
    },
    resolution: { hours: "48:00", expected: "Mon, 05:00 PM", progress: 15 },
  },
  {
    id: 6,
    code: "RR-751",
    text: "Ring Rolling maintenance schedule",
    level: "Critical",
    type: "Maintenance",
    narrative:
      "Preventive maintenance on the ring rolling mill is overdue by six days. Vibration readings on the main drive are trending upward and the next planned window conflicts with a high-priority order. Maintenance needs a confirmed shutdown slot.",
    activity: {
      name: "Meera Iyer",
      role: "Maintenance Manager",
      since: "08:30 AM",
      task: "Shutdown Window Negotiation & Spares Check",
    },
    resolution: { hours: "08:30", expected: "Tomorrow, 09:00 AM", progress: 60 },
  },
];

/* ---------- Chart data ---------- */
const OCTOBER_RAW = [
  20, 25, 26, 29, 30, 49, 33, 41, 52, 31, 38, 33, 36, 47, 52, 37, 45, 84, 38,
  44, 48, 52, 47, 46, 43, 50, 52, 40, 58, 63, 24, 31, 32, 31, 27, 26, 27, 72,
  44, 43, 66, 59, 55, 52, 54, 55, 50, 53, 47, 52, 49, 56,
];

// deterministic placeholder series for the other months (replace with API data)
const buildSeries = (seed) => {
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  let v = 35 + rand() * 20;
  return Array.from({ length: 52 }, () => {
    v += (rand() - 0.5) * 22;
    v = Math.max(22, Math.min(88, v));
    return Math.round(v);
  });
};

const toChartData = (raw) =>
  raw.map((value, index) => ({
    i: index,
    value,
    label: index % 4 === 0 ? `W${index / 4 + 1}` : "",
  }));

const CHART_BY_MONTH = MONTHS.reduce((acc, month, idx) => {
  acc[month] = toChartData(
    month === "October" ? OCTOBER_RAW : buildSeries(idx + 3),
  );
  return acc;
}, {});

const getForecast = (month, data) => {
  if (month === "October") return { otd: 94, risk: 4 };
  const last = data.slice(-8).map((d) => d.value);
  const avg = last.reduce((a, b) => a + b, 0) / last.length;
  return {
    otd: Math.min(99, Math.round(avg + 30)),
    risk: Math.max(1, Math.round((100 - avg) / 12)),
  };
};

/* =========================================
   HELPERS
========================================= */

const formatDate = (iso) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${MON_SHORT[Number(m) - 1]}/${y}`;
};

// "2026-11-12" -> "12 NOV 2026"
const formatLong = (iso) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d} ${MON_SHORT[Number(m) - 1].toUpperCase()} ${y}`;
};

const daysBetween = (a, b) => {
  const [y1, m1, d1] = a.split("-").map(Number);
  const [y2, m2, d2] = b.split("-").map(Number);
  return Math.round(
    (Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000,
  );
};

const initials = (name) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const pad2 = (n) => String(n).padStart(2, "0");

const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

const downloadCsv = (filename, headers, row) => {
  const csv = `${headers.map(csvCell).join(",")}\n${row.map(csvCell).join(",")}\n`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

const escapeHtml = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

// opens a print view of the work order (user can "Save as PDF")
const exportOrderPdf = (order, orderComments) => {
  const w = window.open("", "_blank");
  if (!w) return;
  const buffer = daysBetween(order.operationDate, order.dueDate);
  const rows = [
    ["Order No", order.orderNo],
    ["Status", order.status],
    ["Received Type", order.receivedType],
    ["Customer", order.customerName],
    ["End Customer", order.endCustomer],
    ["Priority", order.priority],
    ["Facility", order.facility],
    ["Production", `${order.qty} / ${order.plannedQty} Units`],
    ["Current Yield", `${order.yieldPct}%`],
    ["Phase", order.phase],
    ["Next", order.nextPhase],
    ["Operation Date", formatLong(order.operationDate)],
    ["Due Date", formatLong(order.dueDate)],
    ["Buffer", `${buffer >= 0 ? "+" : ""}${buffer} days`],
  ];
  const commentHtml = orderComments.length
    ? `<h3>Comments</h3>${orderComments
        .map(
          (c) =>
            `<p><b>${escapeHtml(c.name)}</b> <small>${escapeHtml(c.at)}</small><br/>${escapeHtml(c.text)}</p>`,
        )
        .join("")}`
    : "";
  w.document.write(`<!doctype html><html><head><title>${escapeHtml(order.orderNo)}</title>
<style>body{font-family:Arial,sans-serif;padding:32px;color:#1c2233}h1{font-size:20px}
table{border-collapse:collapse;width:100%;margin-top:12px}td{border:1px solid #ddd;padding:8px 10px;font-size:13px}
td:first-child{width:35%;background:#f3f4fa;font-weight:bold}small{color:#777}</style></head>
<body><h1>Work Order Details — ${escapeHtml(order.orderNo)}</h1>
<table>${rows.map(([k, v]) => `<tr><td>${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>
${commentHtml}</body></html>`);
  w.document.close();
  w.focus();
  w.print();
};

/* ---------- Customer format downloads (upload icon menu) ---------- */
const FORMATS = [
  {
    key: "internal",
    label: "Internal Customer - Format",
    icon: "doc",
    fields: [
      ["Order No", (o) => o.orderNo],
      ["Received Type", (o) => o.receivedType],
      ["Customer", (o) => o.customerName],
      ["End Customer", (o) => o.endCustomer],
      ["Operation Date", (o) => formatDate(o.operationDate)],
      ["Due Date", (o) => formatDate(o.dueDate)],
      ["Produced Qty", (o) => o.qty],
      ["Planned Qty", (o) => o.plannedQty],
      ["Progress %", (o) => o.progress],
      ["Status", (o) => o.status],
      ["Prediction", (o) => o.prediction.label],
      ["Shift", (o) => o.shift],
    ],
  },
  {
    key: "external",
    label: "External Customer - Format",
    icon: "share",
    fields: [
      ["Order No", (o) => o.orderNo],
      ["Description", (o) => o.receivedType],
      ["Customer", (o) => o.customerName],
      ["Due Date", (o) => formatDate(o.dueDate)],
      ["Quantity", (o) => `${o.qty} / ${o.plannedQty}`],
      ["Status", (o) => o.status],
    ],
  },
  {
    key: "export",
    label: "Export Customer - Format",
    icon: "person",
    fields: [
      ["Order No", (o) => o.orderNo],
      ["Customer", (o) => o.customerName],
      ["End Customer", (o) => o.endCustomer],
      ["Facility", (o) => o.facility],
      ["Priority", (o) => o.priority],
      ["Planned Qty", (o) => o.plannedQty],
      ["Due Date", (o) => formatDate(o.dueDate)],
    ],
  },
];

/* ---------- Inline icons ---------- */
const Svg = ({ children, size = 18, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

const DocIcon = (p) => (
  <Svg {...p}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4M9 12h6M9 16h6" />
  </Svg>
);
const ShareIcon = (p) => (
  <Svg {...p}>
    <path d="M12 15V4M8 8l4-4 4 4M5 12v8h14v-8" />
  </Svg>
);
const PersonIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.6 3-5.5 7-5.5s7 1.9 7 5.5z" />
  </Svg>
);
const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Svg>
);
const TimerIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="13.5" r="7.5" />
    <path d="M12 9.5v4l2.5 1.5M9.5 3h5M12 3v3" />
  </Svg>
);
const CalendarIcon = (p) => (
  <Svg {...p}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M8 3v4M16 3v4" />
  </Svg>
);
const CalendarCheckIcon = (p) => (
  <Svg {...p}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" />
  </Svg>
);
const DownloadIcon = (p) => (
  <Svg {...p}>
    <path d="M12 4v11M8 11l4 4 4-4M5 20h14" />
  </Svg>
);

const FORMAT_ICONS = { doc: DocIcon, share: ShareIcon, person: PersonIcon };

/* Table columns: label, filterable text, raw sort value */
const COLUMNS = [
  {
    key: "orderNo",
    label: "ORDER NO",
    filterable: true,
    text: (o) => o.orderNo,
    sort: (o) => o.orderNo,
  },
  {
    key: "receivedType",
    label: "RECEIVED TYPE",
    filterable: true,
    text: (o) => o.receivedType,
    sort: (o) => o.receivedType,
  },
  {
    key: "customer",
    label: "CUSTOMER",
    filterable: true,
    text: (o) => o.customer,
    sort: (o) => o.customer,
  },
  {
    key: "operationDate",
    label: "OPERATION DATE",
    filterable: true,
    text: (o) => formatDate(o.operationDate),
    sort: (o) => o.operationDate,
  },
  {
    key: "dueDate",
    label: "DUE DATE",
    filterable: true,
    text: (o) => formatDate(o.dueDate),
    sort: (o) => o.dueDate,
  },
  {
    key: "progress",
    label: "PROGRESS",
    filterable: true,
    text: (o) => `${o.progress}%`,
    sort: (o) => o.progress,
  },
  {
    key: "qty",
    label: "QTY",
    filterable: true,
    text: (o) => String(o.qty),
    sort: (o) => o.qty,
  },
  {
    key: "endCustomer",
    label: "END CUSTOMER",
    filterable: true,
    text: (o) => o.endCustomer,
    sort: (o) => o.endCustomer,
  },
  {
    key: "status",
    label: "STATUS",
    filterable: false,
    text: (o) => o.status,
    sort: (o) => o.status,
  },
  {
    key: "prediction",
    label: "PREDICTION",
    filterable: false,
    text: (o) => o.prediction.label,
    sort: (o) => o.prediction.label,
  },
  { key: "action", label: "ACTION", filterable: false, sortable: false },
];

const EMPTY_FILTERS = COLUMNS.reduce((acc, c) => ({ ...acc, [c.key]: "" }), {});

const DEFAULT_FROM = "2026-05-01";
const DEFAULT_TO = "2026-05-21";

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return <div className="mrd-chart-tooltip">{payload[0].value}%</div>;
};

/* =========================================
   COMPONENT
========================================= */

export default function ManagementReviewDashboard() {
  const [shift, setShift] = useState("All");
  const [period, setPeriod] = useState("Daily Review");

  const [orders] = useState(ORDERS);
  const [selected, setSelected] = useState([]);
  const [fromDate, setFromDate] = useState(DEFAULT_FROM);
  const [toDate, setToDate] = useState(DEFAULT_TO);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);

  const [modal, setModal] = useState(null); // { type: "order" | "comment" | "issue", id }
  const [comments, setComments] = useState({}); // { [orderId]: [{ id, name, text, at }] }
  const [commentDraft, setCommentDraft] = useState("");
  const [commenterName, setCommenterName] = useState(CURRENT_USER);
  const [commentError, setCommentError] = useState("");
  const [formatMenu, setFormatMenu] = useState(null); // { id, x, y }
  const selectAllRef = useRef(null);

  const [month, setMonth] = useState("October");
  const [issues, setIssues] = useState(ISSUES);
  const [newIssue, setNewIssue] = useState("");
  const [newIssueType, setNewIssueType] = useState("");
  const [issueError, setIssueError] = useState("");

  /* ---------- filtering + sorting ---------- */
  const filteredOrders = useMemo(() => {
    let rows = orders.filter((order) => {
      if (shift !== "All" && order.shift !== shift) return false;
      if (fromDate && order.operationDate < fromDate) return false;
      if (toDate && order.operationDate > toDate) return false;

      return COLUMNS.every((col) => {
        const term = filters[col.key]?.trim().toLowerCase();
        if (!col.filterable || !term) return true;
        return col.text(order).toLowerCase().includes(term);
      });
    });

    if (sort.key) {
      const col = COLUMNS.find((c) => c.key === sort.key);
      rows = [...rows].sort((a, b) => {
        const x = col.sort(a);
        const y = col.sort(b);
        const result =
          typeof x === "number" ? x - y : String(x).localeCompare(String(y));
        return sort.dir === "asc" ? result : -result;
      });
    }
    return rows;
  }, [orders, shift, fromDate, toDate, filters, sort]);

  /* ---------- pagination ---------- */
  const totalRows = filteredOrders.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageRows = filteredOrders.slice(startIndex, startIndex + PAGE_SIZE);

  const rangeStart = totalRows === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, totalRows);

  // go back to first page whenever the result set changes
  useEffect(() => {
    setPage(1);
  }, [shift, fromDate, toDate, filters, sort]);

  /* ---------- select all (current page) ---------- */
  const pageIds = pageRows.map((o) => o.id);
  const selectedOnPage = pageIds.filter((id) => selected.includes(id)).length;
  const allOnPageSelected =
    pageIds.length > 0 && selectedOnPage === pageIds.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate =
        selectedOnPage > 0 && selectedOnPage < pageIds.length;
    }
  }, [selectedOnPage, pageIds.length]);

  const toggleRow = (id) => {
    setSelected((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  };

  const toggleAllRows = (checked) => {
    setSelected((cur) =>
      checked
        ? Array.from(new Set([...cur, ...pageIds]))
        : cur.filter((id) => !pageIds.includes(id)),
    );
  };

  /* ---------- handlers ---------- */
  const handleSort = (key) => {
    setSort((cur) => {
      if (cur.key !== key) return { key, dir: "asc" };
      if (cur.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: "asc" }; // third click clears sort
    });
  };

  const handleFilterChange = (key, value) => {
    setFilters((cur) => ({ ...cur, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(EMPTY_FILTERS);
    setSort({ key: null, dir: "asc" });
    setFromDate(DEFAULT_FROM);
    setToDate(DEFAULT_TO);
    setShift("All");
  };

  /* ---------- popups ---------- */
  const closeModal = () => setModal(null);

  const openOrder = (id) => setModal({ type: "order", id });

  const openComment = (id) => {
    setCommentDraft("");
    setCommenterName(CURRENT_USER);
    setCommentError("");
    setModal({ type: "comment", id });
  };

  const openIssue = (id) => setModal({ type: "issue", id });

  const saveComment = () => {
    if (!commentDraft.trim()) {
      setCommentError("Please enter a comment.");
      return;
    }
    const entry = {
      id: Date.now(),
      name: commenterName.trim() || CURRENT_USER,
      text: commentDraft.trim(),
      at: new Date().toLocaleString(),
    };
    setComments((cur) => ({
      ...cur,
      [modal.id]: [...(cur[modal.id] || []), entry],
    }));
    setModal(null);
  };

  /* ---------- format menu (upload icon) ---------- */
  const toggleFormatMenu = (e, id) => {
    if (formatMenu?.id === id) {
      setFormatMenu(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setFormatMenu({
      id,
      x: Math.max(8, rect.right - 230),
      y: rect.bottom + 6,
    });
  };

  const downloadFormat = (format, order) => {
    downloadCsv(
      `${order.orderNo}_${format.key}_format.csv`,
      format.fields.map(([h]) => h),
      format.fields.map(([, fn]) => fn(order)),
    );
    setFormatMenu(null);
  };

  useEffect(() => {
    if (!modal && !formatMenu) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") {
        setModal(null);
        setFormatMenu(null);
      }
    };
    const onDown = (e) => {
      if (
        formatMenu &&
        !e.target.closest(".mrd-format-menu") &&
        !e.target.closest(".mrd-upload-btn")
      ) {
        setFormatMenu(null);
      }
    };
    const onMove = () => setFormatMenu(null);

    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [modal, formatMenu]);

  /* ---------- issues ---------- */
  const addIssue = () => {
    const text = newIssue.trim();
    if (!text) return;
    if (!newIssueType) {
      setIssueError("Please select the type of the issue.");
      return;
    }
    const nextId = Math.max(0, ...issues.map((i) => i.id)) + 1;
    setIssues((cur) => [
      ...cur,
      {
        id: nextId,
        code: `ISS-${nextId}`,
        text,
        level: "Low",
        type: newIssueType,
        narrative: "",
        activity: null,
        resolution: null,
      },
    ]);
    setNewIssue("");
    setNewIssueType("");
    setIssueError("");
  };

  const cycleLevel = (e, id) => {
    e.stopPropagation();
    setIssues((cur) =>
      cur.map((item) =>
        item.id === id
          ? {
              ...item,
              level: LEVELS[(LEVELS.indexOf(item.level) + 1) % LEVELS.length],
            }
          : item,
      ),
    );
  };

  /* ---------- chart ---------- */
  const chartData = CHART_BY_MONTH[month];
  const weekTicks = chartData.filter((d) => d.label).map((d) => d.i);
  const forecast = getForecast(month, chartData);

  /* ---------- popup data ---------- */
  const modalOrder =
    modal && modal.type !== "issue"
      ? orders.find((o) => o.id === modal.id)
      : null;
  const modalIssue =
    modal && modal.type === "issue"
      ? issues.find((i) => i.id === modal.id)
      : null;
  const menuOrder = formatMenu
    ? orders.find((o) => o.id === formatMenu.id)
    : null;

  /* =========================================
     RENDER
  ========================================= */
  return (
    <>
      <Header />

      <main className="mrd-page">
        {/* ===== Page header ===== */}
        <div className="mrd-page-header">
          <div className="mrd-page-title">Management Review Dashboard</div>

          <div className="mrd-controls">
            <label className="mrd-shift-control">
              <span>SHIFT</span>

              <select value={shift} onChange={(e) => setShift(e.target.value)}>
                {SHIFTS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <div className="mrd-period-control">
              <span className="mrd-period-label">Reporting Period</span>

              <div className="mrd-period-buttons">
                {PERIODS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={period === item ? "mrd-period-active" : ""}
                    onClick={() => setPeriod(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== KPI cards ===== */}
        <div className="mrd-kpi-grid">
          {KPI_CARDS.map((card) => {
            const data = KPI_VALUES[period][card.key];
            return (
              <div
                key={card.key}
                className={`mrd-kpi-card mrd-kpi-${card.tone}`}
              >
                <div className="mrd-kpi-content">
                  <div>
                    <div className="mrd-kpi-value">{data.value}</div>
                    <div className="mrd-kpi-label">{card.label}</div>
                  </div>
                  <span>
                    <img src={card.icon} alt="" />
                  </span>
                </div>
                <div className="mrd-kpi-progress">
                  <span style={{ width: `${data.progress}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* ===== Production table ===== */}
        <div className="mrd-card mrd-table-card">
          <div className="mrd-table-header">
            <h2>Production Line Status — Real-Time</h2>

            <div className="mrd-table-tools">
              <div className="mrd-date-range">
                <label>
                  <span aria-hidden="true">📅</span>
                  <input
                    type="date"
                    value={fromDate}
                    max={toDate || undefined}
                    onChange={(e) => setFromDate(e.target.value)}
                    aria-label="From date"
                  />
                </label>
                <label>
                  <span aria-hidden="true">📅</span>
                  <input
                    type="date"
                    value={toDate}
                    min={fromDate || undefined}
                    onChange={(e) => setToDate(e.target.value)}
                    aria-label="To date"
                  />
                </label>
              </div>

              <button
                type="button"
                className="mrd-filter-button"
                aria-label="Reset filters"
                title="Reset filters"
                onClick={resetFilters}
              >
                <img src="/Management_Review/filter_icon.svg" alt="" />
              </button>
            </div>
          </div>

          <div className="mrd-table-scroll">
            <table className="mrd-production-table">
              <thead>
                <tr>
                  <th className="mrd-checkbox-column">
                    <input
                      ref={selectAllRef}
                      type="checkbox"
                      checked={allOnPageSelected}
                      onChange={(e) => toggleAllRows(e.target.checked)}
                      aria-label="Select all orders on this page"
                    />
                  </th>

                  {COLUMNS.map((col) => {
                    const sortable = col.sortable !== false;
                    const active = sort.key === col.key;
                    return (
                      <th
                        key={col.key}
                        className={sortable ? "mrd-th-sortable" : ""}
                        onClick={
                          sortable ? () => handleSort(col.key) : undefined
                        }
                        aria-sort={
                          active
                            ? sort.dir === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                      >
                        {col.label}
                        {sortable && (
                          <i
                            className={`mrd-sort-icon ${active ? "mrd-sort-active" : ""}`}
                          >
                            {active ? (sort.dir === "asc" ? "▲" : "▼") : "⇅"}
                          </i>
                        )}
                      </th>
                    );
                  })}
                </tr>

                <tr className="mrd-filter-row">
                  <th />
                  {COLUMNS.map((col) => (
                    <th key={col.key}>
                      {col.filterable && (
                        <input
                          placeholder=""
                          value={filters[col.key]}
                          onChange={(e) =>
                            handleFilterChange(col.key, e.target.value)
                          }
                          aria-label={`Filter ${col.label}`}
                        />
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {pageRows.length === 0 && (
                  <tr>
                    <td colSpan={COLUMNS.length + 1} className="mrd-empty-row">
                      No orders found for the selected filters.
                    </td>
                  </tr>
                )}

                {pageRows.map((order) => {
                  const commentCount = comments[order.id]?.length || 0;
                  return (
                    <tr key={order.id}>
                      <td className="mrd-checkbox-column">
                        <input
                          type="checkbox"
                          checked={selected.includes(order.id)}
                          onChange={() => toggleRow(order.id)}
                        />
                      </td>

                      <td className="mrd-text-bold">{order.orderNo}</td>
                      <td className="mrd-order-type">{order.receivedType}</td>
                      <td className="mrd-text-bold">{order.customer}</td>
                      <td className="mrd-text-muted">
                        {formatDate(order.operationDate)}
                      </td>

                      <td
                        className={`mrd-text-bold ${
                          order.status === "DELAYED"
                            ? "mrd-due-late"
                            : "mrd-due-date"
                        }`}
                      >
                        {formatDate(order.dueDate)}
                      </td>

                      <td>
                        <div className="mrd-progress-track">
                          <span
                            className={`mrd-progress-fill ${
                              order.status === "DELAYED"
                                ? "mrd-progress-red"
                                : "mrd-progress-green"
                            }`}
                            style={{ width: `${order.progress}%` }}
                          />
                        </div>
                      </td>

                      <td>{order.qty}</td>
                      <td>{order.endCustomer}</td>

                      <td>
                        <span
                          className={`mrd-status-badge ${
                            order.status === "ON-TIME"
                              ? "mrd-status-ok"
                              : "mrd-status-delayed"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`mrd-prediction mrd-prediction-${order.prediction.tone}`}
                        >
                          <i />
                          {order.prediction.label}
                        </span>
                      </td>

                      <td className="mrd-action-buttons">
                        <button
                          type="button"
                          aria-label="View"
                          title="View details"
                          onClick={() => openOrder(order.id)}
                        >
                          👁
                        </button>
                        <button
                          type="button"
                          aria-label="Comment"
                          title={
                            commentCount
                              ? `${commentCount} comment(s) — add another`
                              : "Add comment"
                          }
                          className={commentCount ? "mrd-action-done" : ""}
                          onClick={() => openComment(order.id)}
                        >
                          💬
                        </button>
                        <button
                          type="button"
                          aria-label="Upload"
                          title="Customer formats"
                          className={`mrd-upload-btn ${
                            formatMenu?.id === order.id ? "mrd-action-done" : ""
                          }`}
                          onClick={(e) => toggleFormatMenu(e, order.id)}
                        >
                          ⬆
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ===== Pagination ===== */}
          <div className="mrd-pagination">
            <button
              type="button"
              aria-label="First page"
              disabled={currentPage === 1}
              onClick={() => setPage(1)}
            >
              ⏮
            </button>
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              ⏪
            </button>

            <span>
              {totalRows === 0
                ? "0 records"
                : `${rangeStart} to ${pad2(rangeEnd)} of ${totalRows}`}
            </span>

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              ⏩
            </button>
            <button
              type="button"
              aria-label="Last page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(totalPages)}
            >
              ⏭
            </button>
          </div>
        </div>

        {/* ===== Chart and Issues ===== */}
        <div className="mrd-bottom-grid">
          {/* OTD Chart */}
          <div className="mrd-card mrd-chart-card">
            <div className="mrd-chart-header">
              <h2>OTD Trend &amp; Forecast</h2>

              <select value={month} onChange={(e) => setMonth(e.target.value)}>
                {MONTHS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="mrd-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 20, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="mrdOtdFill" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#3b6ff5"
                        stopOpacity={0.28}
                      />
                      <stop
                        offset="100%"
                        stopColor="#3b6ff5"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid vertical={false} stroke="#e5e8f0" />

                  <XAxis
                    dataKey="i"
                    ticks={weekTicks}
                    tickFormatter={(index) => chartData[index]?.label}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#8a90a2" }}
                  />

                  <YAxis
                    domain={[20, 100]}
                    ticks={[20, 40, 60, 80, 100]}
                    tickFormatter={(value) => `${value}%`}
                    tickLine={false}
                    axisLine={false}
                    width={40}
                    tick={{ fontSize: 11, fill: "#8a90a2" }}
                  />

                  <Tooltip content={<ChartTooltip />} />

                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b6ff5"
                    strokeWidth={1.5}
                    fill="url(#mrdOtdFill)"
                    dot={false}
                    activeDot={{ r: 4, fill: "#3b6ff5" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mrd-chart-footer">
              <p>
                Next week OTD forecast:
                <b>{forecast.otd}%</b>
                <span>| Risk: {forecast.risk} orders</span>
              </p>

              <small>
                Based on current WIP, bottleneck analysis, and historical
                patterns
              </small>
            </div>
          </div>

          {/* Issues Log */}
          <aside className="mrd-card mrd-issues-card">
            <h2>Issues &amp; Decisions Log</h2>

            <ul className="mrd-issue-list">
              {issues.map((item) => (
                <li
                  key={item.id}
                  className={`mrd-issue-item mrd-issue-clickable mrd-issue-${item.level.toLowerCase()}`}
                  role="button"
                  tabIndex={0}
                  title="View issue details"
                  onClick={() => openIssue(item.id)}
                  onKeyDown={(e) => e.key === "Enter" && openIssue(item.id)}
                >
                  <span className="mrd-issue-text">
                    {item.text}
                    <small className="mrd-issue-type">{item.type}</small>
                  </span>
                  <b
                    className="mrd-issue-level"
                    title="Click to change level"
                    onClick={(e) => cycleLevel(e, item.id)}
                  >
                    {item.level}
                  </b>
                </li>
              ))}
            </ul>

            <select
              className="mrd-issue-type-select"
              value={newIssueType}
              onChange={(e) => {
                setNewIssueType(e.target.value);
                setIssueError("");
              }}
              aria-label="Issue type"
            >
              <option value="" disabled>
                Select issue type
              </option>
              {ISSUE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <div className="mrd-issue-input">
              <input
                value={newIssue}
                onChange={(e) => setNewIssue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addIssue()}
                placeholder="Add New Issues/decisions......"
              />

              <button type="button" onClick={addIssue}>
                + Add
              </button>
            </div>

            {issueError && <p className="mrd-issue-error">{issueError}</p>}
          </aside>
        </div>
      </main>

      {/* ===== Customer format menu (upload icon) ===== */}
      {formatMenu && menuOrder && (
        <div
          className="mrd-format-menu"
          style={{ top: formatMenu.y, left: formatMenu.x }}
          role="menu"
        >
          {FORMATS.map((format) => {
            const Icon = FORMAT_ICONS[format.icon];
            return (
              <button
                key={format.key}
                type="button"
                role="menuitem"
                onClick={() => downloadFormat(format, menuOrder)}
              >
                <Icon />
                <span>{format.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ===== Work Order Details popup ===== */}
      {modal?.type === "order" && modalOrder && (
        <div className="mrd-modal-backdrop" onClick={closeModal}>
          <div
            className="mrd-modal mrd-modal-order"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mrd-modal-head">
              <div>
                <div className="mrd-modal-eyebrow">WORK ORDER DETAILS</div>
                <div className="mrd-wo-title">
                  <h3>{modalOrder.orderNo}</h3>
                  <span
                    className={`mrd-wo-badge ${
                      modalOrder.status === "ON-TIME"
                        ? "mrd-wo-badge-ok"
                        : "mrd-wo-badge-bad"
                    }`}
                  >
                    {modalOrder.status}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="mrd-modal-close"
                aria-label="Close"
                onClick={closeModal}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mrd-modal-body">
              <div className="mrd-wo-grid">
                <div>
                  <div className="mrd-wo-label">RECEIVED TYPE</div>
                  <div className="mrd-wo-value">{modalOrder.receivedType}</div>
                </div>
                <div>
                  <div className="mrd-wo-label">CUSTOMER</div>
                  <div className="mrd-wo-value mrd-wo-customer">
                    <span className="mrd-wo-logo">{modalOrder.customerCode}</span>
                    {modalOrder.customerName}
                  </div>
                </div>
                <div>
                  <div className="mrd-wo-label">PRIORITY</div>
                  <div className="mrd-wo-value mrd-wo-priority">
                    <b
                      className={`mrd-wo-flag ${
                        ["Critical Path", "High"].includes(modalOrder.priority)
                          ? "mrd-wo-flag-hot"
                          : ""
                      }`}
                    >
                      !
                    </b>
                    {modalOrder.priority}
                  </div>
                </div>
                <div>
                  <div className="mrd-wo-label">FACILITY</div>
                  <div className="mrd-wo-value mrd-wo-light">
                    {modalOrder.facility}
                  </div>
                </div>
              </div>

              <hr className="mrd-wo-divider" />

              <div className="mrd-wo-progress-head">
                <div>
                  <div className="mrd-wo-label">PRODUCTION PROGRESS</div>
                  <div className="mrd-wo-units">
                    {modalOrder.qty}
                    <span> / {modalOrder.plannedQty} Units</span>
                  </div>
                </div>
                <div className="mrd-wo-yield">
                  <div className="mrd-wo-label">CURRENT YIELD</div>
                  <b>{modalOrder.yieldPct}%</b>
                </div>
              </div>

              <div className="mrd-wo-bar">
                <span
                  style={{
                    width: `${Math.min(
                      100,
                      (modalOrder.qty / modalOrder.plannedQty) * 100,
                    )}%`,
                  }}
                />
              </div>

              <div className="mrd-wo-phase">
                <span>PHASE: {modalOrder.phase.toUpperCase()}</span>
                <span>NEXT: {modalOrder.nextPhase.toUpperCase()}</span>
              </div>

              <div className="mrd-wo-dates">
                <div className="mrd-wo-date-card">
                  <div className="mrd-wo-label">OPERATION DATE</div>
                  <div className="mrd-wo-date">
                    <CalendarIcon />
                    {formatLong(modalOrder.operationDate)}
                  </div>
                </div>
                <div className="mrd-wo-date-card">
                  <div className="mrd-wo-label">DUE DATE</div>
                  <div className="mrd-wo-date">
                    <CalendarCheckIcon />
                    {formatLong(modalOrder.dueDate)}
                  </div>
                </div>
              </div>

              {(() => {
                const buffer = daysBetween(
                  modalOrder.operationDate,
                  modalOrder.dueDate,
                );
                return (
                  <div
                    className={`mrd-wo-buffer ${
                      modalOrder.status === "DELAYED" ? "mrd-wo-buffer-bad" : ""
                    }`}
                  >
                    <span>Buffer remains:</span>
                    <b>
                      {buffer >= 0 ? "+ " : "- "}
                      {Math.abs(buffer)} DAYS
                    </b>
                  </div>
                );
              })()}

              {comments[modalOrder.id]?.length > 0 && (
                <div className="mrd-wo-comments">
                  <div className="mrd-wo-label">COMMENTS</div>
                  {comments[modalOrder.id].map((c) => (
                    <div key={c.id} className="mrd-wo-comment">
                      <div>
                        <b>{c.name}</b>
                        <small>{c.at}</small>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mrd-modal-foot">
              <button
                type="button"
                className="mrd-btn-outline"
                onClick={() =>
                  exportOrderPdf(modalOrder, comments[modalOrder.id] || [])
                }
              >
                <DownloadIcon size={14} />
                EXPORT PDF
              </button>
              <button
                type="button"
                className="mrd-btn-blue"
                onClick={closeModal}
              >
                CLOSE DETAILS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Add Comment popup ===== */}
      {modal?.type === "comment" && modalOrder && (
        <div className="mrd-modal-backdrop" onClick={closeModal}>
          <div
            className="mrd-modal mrd-modal-comment"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mrd-modal-head">
              <h3 className="mrd-modal-title">Add Comment</h3>
              <button
                type="button"
                className="mrd-modal-close"
                aria-label="Close"
                onClick={closeModal}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mrd-modal-body">
              <label className="mrd-field">
                <span className="mrd-field-label">COMMENT</span>
                <textarea
                  rows={5}
                  value={commentDraft}
                  onChange={(e) => {
                    setCommentDraft(e.target.value);
                    setCommentError("");
                  }}
                  placeholder="Enter your comment here..."
                  autoFocus
                />
              </label>

              <label className="mrd-field">
                <span className="mrd-field-label">COMMENTER NAME</span>
                <input
                  value={commenterName}
                  onChange={(e) => setCommenterName(e.target.value)}
                />
              </label>

              {commentError && <p className="mrd-field-error">{commentError}</p>}
            </div>

            <div className="mrd-modal-foot">
              <button
                type="button"
                className="mrd-btn-text"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button
                type="button"
                className="mrd-btn-navy"
                onClick={saveComment}
              >
                Add Comment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Issue Details popup ===== */}
      {modal?.type === "issue" && modalIssue && (
        <div className="mrd-modal-backdrop" onClick={closeModal}>
          <div
            className="mrd-modal mrd-modal-issue"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mrd-modal-head">
              <div className="mrd-issue-head-left">
                <span
                  className={`mrd-level-badge mrd-level-${modalIssue.level.toLowerCase()}`}
                >
                  {modalIssue.level.toUpperCase()}
                </span>
                <h3 className="mrd-modal-title">
                  Issue #{modalIssue.code}: {modalIssue.text}
                </h3>
              </div>
              <button
                type="button"
                className="mrd-modal-close"
                aria-label="Close"
                onClick={closeModal}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mrd-modal-body">
              <section className="mrd-issue-panel">
                <h4>
                  <DocIcon size={20} />
                  Issue Narrative
                </h4>
                <p>
                  {modalIssue.narrative ||
                    "No detailed narrative has been added for this item yet."}
                </p>
                <div className="mrd-issue-meta">
                  <span>Type:</span> {modalIssue.type}
                </div>
              </section>

              <div className="mrd-issue-cards">
                <section className="mrd-issue-panel mrd-activity-card">
                  <TimerIcon className="mrd-activity-watermark" size={56} />
                  <h4>Current Activity</h4>

                  {modalIssue.activity ? (
                    <>
                      <div className="mrd-person">
                        <div className="mrd-avatar">
                          {initials(modalIssue.activity.name)}
                          <i />
                        </div>
                        <div>
                          <div className="mrd-person-name">
                            {modalIssue.activity.name}
                          </div>
                          <div className="mrd-person-role">
                            {modalIssue.activity.role} • Active since{" "}
                            {modalIssue.activity.since}
                          </div>
                        </div>
                      </div>

                      <div className="mrd-task-box">
                        <span>CURRENT TASK</span>
                        <b>{modalIssue.activity.task}</b>
                      </div>
                    </>
                  ) : (
                    <p className="mrd-issue-empty">
                      No one has been assigned to this item yet.
                    </p>
                  )}
                </section>

                <section className="mrd-issue-panel mrd-resolution-card">
                  <h4>Estimated Resolution</h4>

                  <div className="mrd-resolution-time">
                    <b>{modalIssue.resolution?.hours || "--:--"}</b>
                    <span>hrs</span>
                  </div>

                  <div className="mrd-resolution-expected">
                    Expected Completion:{" "}
                    {modalIssue.resolution?.expected || "To be updated"}
                  </div>

                  <div className="mrd-resolution-bar">
                    <span
                      style={{ width: `${modalIssue.resolution?.progress || 0}%` }}
                    />
                  </div>
                </section>
              </div>
            </div>

            <div className="mrd-modal-foot">
              <button
                type="button"
                className="mrd-btn-pill"
                onClick={closeModal}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}