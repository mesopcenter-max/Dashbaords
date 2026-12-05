import { useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList } from "recharts";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import "./OEEDashboard.css";

const ICONS = "/OEE_Dashboard";
const periods = ["Today", "This week", "This Month", "Last Quarter"];

const factors = [
    ["Availability", 85, "Uptime / Planned Production"],
    ["Performance", 94, "Actual Speed / Ideal Speed"],
    ["Quality", 98, "Actual Speed / Ideal Speed"],
];

// title, value, change, note, direction, icon, tone
const stats = [
    ["Total Produced", "40,689", "8.5%", "vs last period", "up", "produced", "blue"],
    ["Good Units", "10,293", "1.3%", "Up from past week", "up", "good", "yellow"],
    ["Reject Units", "249", "4.3%", "Down from yesterday", "down", "reject", "green"],
    ["Downtime (Hours)", "2040", "1.8%", "vs last period", "up", "downtime", "red"],
];

const losses = [
    ["Setup & Changeover", "18.5", 35, "#ed1c24"],
    ["Equipment Breakdown", "12.0", 23, "#f7861e"],
    ["Idling/Slow Running", "8.5", 16, "#ffc527"],
    ["Quality Defects", "6.2", 12, "#6a11cb"],
    ["Waiting Material", "4.8", 9, "#009999"],
    ["Operator Shortage", "2.5", 5, "#2f80ed"],
];

const trend = [45, 62, 54, 48, 42, 28, 35, 84, 67, 46, 60, 62, 18, 32, 37, 50, 74, 61, 44, 29, 62, 92, 82]
    .map((value, i) => ({ id: i, value }));
const classLabels = { 3: "Class A", 11: "Class B", 19: "Class C" };

// name, oee, availability, performance, quality, loss, status, status tone, oee tone
const workCenters = [
    ["Forge Shop", 78, 82, 88, 88, "5.5", "At Risk", "orange", "yellow"],
    ["Machining", 74, 78, 85, 85, "7.2", "Critical", "red", "red"],
    ["Heat Treatment", 82, 86, 92, 92, "8.8", "Good", "green", "green"],
    ["Cutting", 86, 90, 94, 94, "10.2", "Excellent", "purple", "teal"],
    ["Laboratory", 92, 95, 96, 96, "12.6", "Excellent", "purple", "purple"],
    ["Assembly", 92, 88, 91, 91, "19.5", "Good", "green", "gray"],
];

const shifts = [
    ["Morning Shift (6 AM - 2 PM)", "81%", "4,820", "94%", "teal"],
    ["Evening Shift (2 PM - 10 PM)", "76%", "4,210", "88%", "red"],
    ["Night Shift (10 PM - 6 AM)", "78%", "3,420", "91%", "purple"],
];

function TopBar() {
    const [period, setPeriod] = useState("Today");
    return (
        <div className="oe-box oe-top">
            <span>
                <img src="/home.svg" alt="" style={{ height: 15, verticalAlign: "middle" }} />
                <img src="/right-Icon.svg" alt="" style={{ height: 10, margin: "0 6px", verticalAlign: "middle" }} />
                <b className="oe-title">OEE & Analytics Dashboard</b>
            </span>
            <div className="oe-filters">
                <label>SHIFT{" "}
                    <select>
                        <option>Shift I (7:00 - 15:00)</option>
                    </select>
                </label>
                {periods.map((p) => (
                    <button type="button" key={p} aria-pressed={period === p}
                        className={`oe-chip ${period === p ? "active" : ""}`}
                        onClick={() => setPeriod(p)}>{p}</button>
                ))}
                <button type="button" className="oe-export">⇪ Export</button>
            </div>
        </div>
    );
}

function Overview() {
    return (
        <div className="oe-box">
            <div className="oe-overview-head">
                <h3>Equipment Effectiveness</h3>
                <div className="oe-dates">📅 01 May 2026 — 📅 21 May 2026</div>
            </div>
            <div className="oe-overview">
                <div className="oe-gauge-card">
                    <div className="oe-gauge">
                        <div><b>87<small>/100</small></b><span>Overall OEE</span></div>
                    </div>
                    <span className="oe-healthy">Healthy</span>
                </div>
                {factors.map(([title, value, note]) => (
                    <div className="oe-factor" key={title}>
                        <b>{title}</b>
                        <strong>{value}<small>%</small></strong>
                        <div className="oe-track"><div style={{ width: `${value}%` }} /></div>
                        <span>{note}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function StatCards() {
    return (
        <div className="oe-stats">
            {stats.map(([title, value, change, note, direction, icon, tone]) => (
                <div className="oe-box oe-stat" key={title}>
                    <div className="oe-stat-head">
                        <div><span>{title}</span><strong>{value}</strong></div>
                        <div className={`oe-icon ${tone}`}><img src={`${ICONS}/${icon}.svg`} alt="" /></div>
                    </div>
                    <small>
                        <b className={direction}>{direction === "up" ? "↗" : "↘"} {change}</b> {note}
                    </small>
                </div>
            ))}
        </div>
    );
}

function LossTable() {
    return (
        <div className="oe-box">
            <h3>Top Loss Analysis (Pareto)</h3>
            <div className="oe-table-wrap">
                <table className="oe-table oe-loss">
                    <thead>
                        <tr><th>Loss Category</th><th>Hours Lost</th><th>Impact %</th><th>Trend</th></tr>
                    </thead>
                    <tbody>
                        {losses.map(([name, hours, impact, color]) => (
                            <tr key={name}>
                                <td>{name}</td><td>{hours}</td><td>{impact}%</td>
                                <td><div className="oe-track"><div style={{ width: `${impact * 1.4}%`, background: color }} /></div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function OEETrend() {
    return (
        <div className="oe-box">
            <h3>OEE Trend (Last 30 Days)</h3>
            <div className="oe-table-wrap">
                <div className="oe-chart">
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={trend} margin={{ top: 15, left: -25 }}>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" />
                            <XAxis dataKey="id" interval={0} tickLine={false} tickFormatter={(id) => classLabels[id] || ""} />
                            <YAxis domain={[0, 100]} />
                            <Tooltip labelFormatter={() => ""} />
                            <Bar dataKey="value" name="OEE" fill="#00ad8e">
                                <LabelList dataKey="value" position="top" />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <p className="oe-summary">📊 Best OEE: 82% | Worst OEE: 76% | Average: 79.1%</p>
        </div>
    );
}

function Comparison() {
    return (
        <div className="oe-box">
            <h3>Work Center OEE Comparison</h3>
            <div className="oe-table-wrap">
                <table className="oe-table">
                    <thead>
                        <tr>
                            {["Work Center", "OEE", "Availability", "Performance", "Quality", "Loss Time (Hrs)", "Status", "View"].map((h) => <th key={h}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {workCenters.map(([name, oee, availability, performance, quality, loss, status, tone, oeeTone]) => (
                            <tr key={name}>
                                <td>{name}</td>
                                <td><span className={`oe-badge ${oeeTone}`}>{oee}%</span></td>
                                <td>{availability}%</td><td>{performance}%</td><td>{quality}%</td>
                                <td>{loss} hrs<small>Total downtime</small></td>
                                <td><b className={`oe-text ${tone}`}>• {status}</b></td>
                                <td><button type="button" className="oe-view" aria-label={`View ${name}`}>👁</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ShiftPerformance() {
    return (
        <div className="oe-box">
            <h3>Shift-Wise Performance</h3>
            <div className="oe-shifts">
                {shifts.map(([name, value, output, efficiency, tone]) => (
                    <div className={`oe-shift ${tone}`} key={name}>
                        <span>{name}</span>
                        <strong>{value}</strong>
                        <small>Output: {output} units</small>
                        <small>Efficiency: {efficiency}</small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function OEEDashboard() {
    return (
        <>
            <Header />
            <div className="oe-page">
                <TopBar />
                <Overview />
                <StatCards />
                <div className="oe-middle">
                    <LossTable />
                    <OEETrend />
                </div>
                <Comparison />
                <ShiftPerformance />
            </div>
            <Footer />
        </>
    );
}