import { useEffect, useState } from "react";
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList } from "recharts";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import "./BottleneckDashboard.css";

/* ---------- Static data ---------- */

const summary = [
    ["780", "Total Queue (Units)"], ["1.5", "Avg Wait Time (Days)"],
    ["8", "Orders Impacted"], ["3", "Active Bottlenecks"],
];

const ranking = [
    { id: 1, name: "Ring Rolling", level: "Critical", tone: "red", queue: 245, wait: "2.3d", util: "135%", impact: "High (4 orders)", progress: 63, trend: "+8%" },
    { id: 2, name: "Heat Treatment", level: "High", tone: "orange", queue: 178, wait: "1.8d", util: "118%", impact: "Medium (2 orders)", progress: 48, trend: "+3%" },
    { id: 3, name: "Machining", level: "Medium", tone: "yellow", queue: 124, wait: "1.1d", util: "104%", impact: "Low (1 order)", progress: 35, trend: "+1%" },
];

const trendData = [
    { day: "Monday", heat: 91, machining: 54, ring: 37, orders: 92 },
    { day: "Tuesday", heat: 48, machining: 36, ring: 12, orders: 51 },
    { day: "Wednesday", heat: 68, machining: 12, ring: 56, orders: 85 },
    { day: "Thursday", heat: 40, machining: 15, ring: 25, orders: 71 },
    { day: "Friday", heat: 63, machining: 24, ring: 39, orders: 39 },
    { day: "Saturday", heat: 73, machining: 54, ring: 19, orders: 64 },
];

const orders = [
    ["FD-102", "GE Aviation", "25-May-2026", "Ring Rolling", "Ring Rolling", "3 days", "Delayed"],
    ["FD-105", "Rolls Royce", "26-May-2026", "Machining", "Machining", "2 days", "Delayed"],
    ["FD-104", "Safran", "28-May-2026", "Heat Treatment", "Heat Treatment", "1 day", "At Risk"],
    ["FD-108", "Boeing", "29-May-2026", "Cutting", "Ring Rolling", "2 days", "On Time"],
    ["FD-103", "Pratt & Whitney", "30-May-2026", "Assembly", "Ring Rolling", "1 day", "At Risk"],
    ["FD-107", "Airbus", "31-May-2026", "Lab", "None", "1 day", "On Time"],
];

const actions = [
    { title: "Ring Rolling - Critical Bottleneck", text: "Add second shift or overtime (Current queue: 245 units, wait time: 2.3 days)", impact: "Reduce queue by 40% in 3 days", label: "Critical Bottleneck", tone: "red" },
    { title: "Heat Treatment - Capacity Constraint", text: "Redistribute load to alternate furnace, prioritize high-priority orders", impact: "Clear 70% of queue within 2 days", label: "High Priority", tone: "orange" },
    { title: "Machining - Tooling Issue", text: "Expedite tool replacement, schedule maintenance during shift change", impact: "Improve OEE from 74% to 82%", label: "Medium Priority", tone: "yellow" },
];

const bars = [
    ["heat", "Heat Treatment", "#ffc527"],
    ["machining", "Machining", "#2f80ed"],
    ["ring", "Ring Rolling", "#dc2027"],
];

const legend = [
    ["red", "Critical Bottleneck"], ["orange", "High Priority"], ["yellow", "Medium Priority"],
    ["green", "Normal / No Bottleneck"], ["pink", "Delayed Orders"],
];

const statusTone = { Delayed: "red", "At Risk": "yellow", "On Time": "green" };

/* ---------- Top bar ---------- */

function LiveClock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return <span className="bn-live">● LIVE | {time.toLocaleTimeString("en-IN")}</span>;
}

function TopBar() {
    return (
         <div className="bn-box bn-top">
            <div style={{display :"flex", alignItems: "center"}}>
                <div style={{ display: "flex", alignItems: "center" , gap: "6px" }}>
                    <img style={{height: "15px"}} src="/home.svg" alt="" />
                    <img style={{height: "10px"}} src="/right-Icon.svg" alt="" />
                </div>
                <b className="md-page-title">Bottleneck Analysis Dashboard</b>
            </div>
            <LiveClock />
        </div>
    );
}

/* ---------- Summary ---------- */

function Summary() {
    return (
        <div className="bn-box bn-summary">
            <div className="bn-gauge-card">
                <div className="bn-gauge" style={{ "--value": "43%" }}>
                    <div><strong>43%</strong><span>Constraint Level</span></div>
                </div>
                <p>Top Bottleneck: <b>Ring Rolling</b></p>
            </div>
            <div className="bn-stats">
                {summary.map(([value, label]) => (
                    <div className="bn-stat" key={label}>
                        <strong>{value}</strong><span>{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ---------- Ranking ---------- */

function BottleneckRanking() {
    return (
        <div className="bn-box">
            <h3>Bottleneck Ranking (By Criticality)</h3>
            <div className="bn-scroll bn-ranking">
                {ranking.map((r) => (
                    <div className="bn-rank" key={r.id}>
                        <div className="bn-row">
                            <b>{r.name}</b>
                            <span className={`bn-badge ${r.tone}`}>● {r.level}</span>
                        </div>
                        <div className="bn-metrics">
                            <span><b>{r.queue}</b>Queue (pcs)</span>
                            <span><b>{r.wait}</b>Wait Time</span>
                            <span><b>{r.util}</b>Capacity Util</span>
                        </div>
                        <small>Impact on OTD: {r.impact}</small>
                        <div className="bn-track">
                            <div className={`bn-fill ${r.tone}`} style={{ width: `${r.progress}%` }} />
                        </div>
                        <small className="bn-trend">Trend: {r.trend} vs last week</small>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ---------- Chart ---------- */

function QueueTrend() {
    return (
        <div className="bn-box">
            <h3>Queue Trend (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={280}>
                <ComposedChart data={trendData} margin={{ top: 15, left: -25 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" fontSize={10} />
                    <YAxis domain={[0, 100]} fontSize={10} />
                    <Tooltip />
                    <Legend iconType="square" wrapperStyle={{ fontSize: 11 }} />
                    {bars.map(([key, name, color]) => (
                        <Bar key={key} dataKey={key} name={name} fill={color} maxBarSize={18}>
                            <LabelList dataKey={key} position="top" fontSize={9} />
                        </Bar>
                    ))}
                    <Line dataKey="orders" name="Work Orders" stroke="#236b0f" strokeWidth={2} />
                </ComposedChart>
            </ResponsiveContainer>
            <small>📈 Interpretation:<br />⬆ Ring Rolling queue increasing - <span className="bn-alert">Immediate attention required</span></small>
        </div>
    );
}

/* ---------- Orders table ---------- */

function OrdersTable() {
    return (
        <div className="bn-box">
            <h3>Orders Impacted By Bottlenecks</h3>
            <div className="bn-table-wrap">
                <table className="bn-table">
                    <thead>
                        <tr>
                            {["WO #", "Customer", "Due Date", "Current Location", "Bottleneck", "Delay (Days)", "Status"].map((h) => <th key={h}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(([wo, customer, due, location, bottleneck, delay, status]) => (
                            <tr key={wo}>
                                <td>{wo}</td><td>{customer}</td><td>{due}</td><td>{location}</td><td>{bottleneck}</td>
                                <td className="bn-alert">{delay}</td>
                                <td><span className={`bn-badge ${statusTone[status]}`}>{status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/* ---------- Recommended actions ---------- */

function RecommendedActions() {
    return (
        <div className="bn-box">
            <h3>Recommended Actions</h3>
            <div className="bn-scroll bn-actions">
                {actions.map((a) => (
                    <div className="bn-action" key={a.title}>
                        <div>
                            <b>{a.title}</b>
                            <p>→ {a.text}</p>
                            <small>Expected impact: {a.impact}</small>
                        </div>
                        <span className={`bn-text ${a.tone}`}>● {a.label}</span>
                    </div>
                ))}
            </div>
            <div className="bn-legend">
                {legend.map(([tone, label]) => (
                    <span key={label}><i className={`bn-fill ${tone}`} />{label}</span>
                ))}
            </div>
        </div>
    );
}

/* ---------- Main component ---------- */

export default function BottleneckDashboard() {
    return (
        <>
            <Header />
            <div className="bn-page">
                <TopBar />
                <Summary />
                <div className="bn-middle">
                    <BottleneckRanking />
                    <QueueTrend />
                </div>
                <OrdersTable />
                <RecommendedActions />
            </div>
            <Footer />
        </>
    );
}