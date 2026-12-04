import { useEffect, useState } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList, ReferenceLine } from "recharts";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import "./SupervisorDashboard.css";

const ICONS = "/Supervisor_Dashboard";
const COLORS = { blue: "#0088ff", yellow: "#ffc527", red: "#cc0a30", green: "#28a745" };

const centers = [
    ["Forge Shop", "forge"], ["Machining", "machining"], ["Heat Treatment", "heat"],
    ["Cutting", "cutting"], ["Assembly", "assembly"], ["All Centers", "all"],
];

const kpis = [
    { title: "Current Week Load", value: "72%", note: "Capacity: 100%", icon: "current" },
    { title: "Next Week Forecast", value: "88%", note: "▲ +16% vs current", icon: "forecast" },
    { title: "Peak Load (3 Months)", value: "112%", note: "Week 5", icon: "peak" },
    { title: "Average Load", value: "91%", note: "Over 13 weeks", icon: "average" },
];

// colours follow the design
const forecast = [
    ["Current", 65, "blue"], ["Next", 68, "blue"], ["W+2", 77, "yellow"], ["W+3", 89, "yellow"],
    ["W+4", 120, "red"], ["W+5", 132, "red"], ["W+6", 140, "red"], ["W+7", 150, "red"],
    ["W+8", 70, "green"], ["W+9", 80, "green"], ["W+10", 50, "green"], ["W+11", 97, "yellow"],
    ["W+12", 78, "blue"],
].map(([week, load, tone]) => ({ week, load, tone }));

const chartLegend = [
    ["red", "Overload (>110%)"], ["yellow", "High Load (90-110%)"],
    ["green", "Optimal (<90%)"], ["blue", "Line: Capacity Limit (100%)"],
];

const alerts = [
    { id: 1, title: "Critical Capacity Alert", level: "Critical", tone: "red", text: "1 week(s) exceeding 110% capacity. Immediate action: Add overtime shifts or outsource Wk 5." },
    { id: 2, title: "Peak Week Management", level: "High", tone: "orange", text: "Week Wk 5 at 129%. Shift 15% of workload to Week 8 or add weekend shifts." },
    { id: 3, title: "Machining Center Bottleneck", level: "High", tone: "orange", text: "Machining at 85% current load, projected to reach 135% at peak. Priority: Add second shift immediately." },
    { id: 4, title: "Preventive Action", level: "Medium", tone: "yellow", text: "6 week(s) at high load. Schedule preventive maintenance during low-load periods." },
    { id: 5, title: "Preventive Action", level: "Low", tone: "green", text: "6 week(s) at high load. Schedule preventive maintenance during low-load periods." },
];

const workCenters = [
    ["Forge Shop", 88, "#ed1c24", "Optimal", "green"],
    ["Machining", 95, "#f7861e", "High Load", "yellow"],
    ["Heat Treatment", 82, "#ffc527", "Optimal", "green"],
    ["Cutting", 78, "#6a11cb", "Optimal", "green"],
    ["Ring Rolling", 110, "#009999", "High Load", "yellow"],
    ["Laboratory", 65, "#2f80ed", "Under Load", "red"],
];

function LiveClock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return <span>● Live | {time.toLocaleTimeString("en-IN")}</span>;
}

function TopBar() {
    return (
        <div className="sv-box sv-top">
            <div style={{display :"flex", alignItems: "center"}}>
                <div style={{ display: "flex", alignItems: "center" , gap: "6px" }}>
                    <img style={{height: "15px"}} src="/home.svg" alt="" />
                    <img style={{height: "10px"}} src="/right-Icon.svg" alt="" />
                </div>
                <b className="sv-title">Supervisor Dashboard (Workload & Planning)</b>
            </div>
            <div className="sv-user">
                <span>👤 User | Shift Supervisor |</span>
                <LiveClock />
            </div>
        </div>
    );
}

function WorkCenterFilter() {
    const [active, setActive] = useState("Machining");
    return (
        <div className="sv-box sv-filter">
            <b>Select Work Center :</b>
            {centers.map(([name, icon]) => (
                <button type="button" key={name} aria-pressed={active === name}
                    className={`sv-chip ${active === name ? "active" : ""}`}
                    onClick={() => setActive(name)}>
                    <img src={`${ICONS}/${icon}.svg`} alt="" />
                    {name}
                </button>
            ))}
        </div>
    );
}

function KpiCards() {
    return (
        <div className="sv-kpis">
            {kpis.map((k) => (
                <div className="sv-kpi" key={k.title}>
                    <div>
                        <span>{k.title}</span>
                        <strong>{k.value}</strong>
                        <small>{k.note}</small>
                    </div>
                    <img src={`${ICONS}/${k.icon}.svg`} alt="" />
                </div>
            ))}
        </div>
    );
}

function WorkloadForecast() {
    return (
        <div className="sv-box">
            <div className="sv-chart-head">
                <div>
                    <h3>3-Month Workload Forecast</h3>
                    <small>Current day production across all plants</small>
                </div>
                <div className="sv-legend">
                    {chartLegend.map(([tone, label]) => (
                        <span key={tone}><i style={{ background: COLORS[tone] }} />{label}</span>
                    ))}
                </div>
                <select aria-label="Forecast period">
                    <option>Oct - Dec</option>
                </select>
            </div>

            <div className="sv-chart-scroll">
                <div className="sv-chart">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={forecast} margin={{ top: 20, right: 10 }}>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" />
                            <XAxis dataKey="week" interval={0} angle={-35} textAnchor="end" height={50}
                                label={{ value: "Time Period (Weeks) →", position: "insideBottom" }} />
                            <YAxis domain={[0, 160]} ticks={[0, 25, 50, 75, 100, 125, 150]}
                                label={{ value: "Capacity Utilization (%)", angle: -90, position: "insideLeft", style: { textAnchor: "middle" } }} />
                            <Tooltip formatter={(v) => `${v}%`} />
                            <ReferenceLine y={100} stroke={COLORS.blue} strokeDasharray="5 4" />
                            <Bar dataKey="load" name="Load" maxBarSize={44}>
                                {forecast.map((d) => <Cell key={d.week} fill={COLORS[d.tone]} />)}
                                <LabelList dataKey="load" position="top" formatter={(v) => `${v}%`} />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

function Alerts() {
    return (
        <div className="sv-box">
            <h3>Alerts and Recommendations</h3>
            <div className="sv-scroll">
                {alerts.map((a) => (
                    <div className="sv-alert" key={a.id}>
                        <div>
                            <b>{a.title}</b>
                            <span className={`sv-level ${a.tone}`}>● {a.level}</span>
                            <p>{a.text}</p>
                        </div>
                        <button type="button" className="sv-btn">Generate</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function LoadStatus() {
    return (
        <div className="sv-box">
            <h3>Work Center Load Status</h3>
            <div className="sv-scroll sv-table-wrap">
                <table className="sv-table">
                    <thead>
                        <tr><th>Work Center</th><th>Current Load</th><th>Capacity</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        {workCenters.map(([name, load, color, status, tone]) => (
                            <tr key={name}>
                                <td>{name}</td>
                                <td>{load}%</td>
                                <td>
                                    <div className="sv-track">
                                        <div style={{ width: `${Math.min(load, 100)}%`, background: color }} />
                                    </div>
                                </td>
                                <td><span className={`sv-badge ${tone}`}>{status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function SupervisorDashboard() {
    return (
        <>
            <Header />
            <div className="sv-page">
                <TopBar />
                <WorkCenterFilter />
                <KpiCards />
                <WorkloadForecast />
                <div className="sv-bottom">
                    <Alerts />
                    <LoadStatus />
                </div>
            </div>
            <Footer />
        </>
    );
}