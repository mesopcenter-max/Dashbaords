import { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import "./ProductionDashboard.css";

const ICONS = "/Production_Dashboard";

/* ---------- Sample data: replace with API response ---------- */

const sampleCounts = { activeCenters: 8, totalWip: 1250, totalQueue: 704, delayedJobs: 3, avgLeadTime: 1.7 };

// helper only to keep the sample data short
const sample = (id, name, status, jobId, jobName, quantity, nextId, nextNote, queue, batches, lead, cycle, due, forecast, delayDays) => ({
    id, name, status,
    currentJobId: jobId,
    jobs: [{ id: jobId, name: jobName, quantity, progress: 100 }],
    nextJob: { id: nextId, note: nextNote },
    queue, batches, leadTime: lead, cycleTime: cycle, due, forecast, delayDays,
});

const sampleCenters = [
    sample("forge", "Forge Shop", "At Risk", "FD-104", "Turbine Disc", 185, "FD-105", "Shaft", 68, 2, 2.5, 1.2, "27-May", "28-May", 1),
    sample("machining", "Machining", "Delayed", "FD-105", "Compressor Blade", 310, "FD-105", "Compressor Blade (120 pcs)", 68, 2, 2.5, 1.2, "28-May", "30-May", 2),
    sample("heat", "Heat Treatment", "At Risk", "FD-106", "Turbine Shaft", 178, "FD-107", "Bearing Housing (65 pcs)", 142, 3, 1.8, 0.9, "29-May", "30-May", 1),
    sample("cutting", "Cutting", "On Time", "FD-103", "Raw Material", 230, "FD-105", "Turbine Disc (185 pcs)", 68, 2, 2.5, 1.2, "26-May", "26-May", 0),
    sample("lab", "Laboratory", "On Time", "FD-107", "Bearing Housing", 89, "FD-108", "Final Assembly (93 pcs)", 29, 2, 1.2, 0.5, "30-May", "29-May", 0),
    sample("assembly", "Assembly", "On Time", "FD-108", "Final Assembly", 93, "FD-109", "Testing (45 pcs)", 64, 2, 2, 1, "31-May", "31-May", 0),
    sample("stores", "Stores Inspection", "On Time", "FD-102", "Material Receipt", 120, "FD-103", "Raw Material (230 pcs)", 41, 1, 0.8, 0.3, "25-May", "25-May", 0),
    sample("planning", "Planning", "On Time", "FD-101", "Order Planning", 45, "FD-102", "Material Receipt (120 pcs)", 3, 1, 0.5, 0.2, "25-May", "24-May", 0),
];

const tones = { "On Time": "green", "At Risk": "yellow", Delayed: "red" };

const legend = [
    ["#009e82", "On Time / Healthy"], ["#ffe58f", "At Risk / Minor Delay"],
    ["#5b10c9", "Current Active Job"], ["#e5383b", "Delayed / Critical"],
    ["#999", "Queue / Waiting Jobs"],
];

/* ---------- Top bar ---------- */

function LiveClock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return <span className="pm-live">● LIVE | {time.toLocaleTimeString("en-IN")}</span>;
}

function TopBar() {
    return (
        <div className="pm-box pm-top">
            <div style={{display :"flex", alignItems: "center"}}>
                <div style={{ display: "flex", alignItems: "center" , gap: "6px" }}>
                    <img style={{height: "15px"}} src="/home.svg" alt="" />
                    <img style={{height: "10px"}} src="/right-Icon.svg" alt="" />
                </div>
                <b className="sv-title">Production Monitoring Dashboard</b>
            </div>
            <LiveClock />
        </div>
    );
}

/* ---------- Top 5 cards: static, only counts change ---------- */

function KpiCards({ counts }) {
    return (
        <div className="pm-kpis">
            <div className="pm-kpi">
                <div><strong>{counts.activeCenters}</strong><span>Active Work Centers</span></div>
                <img src={`${ICONS}/centers.svg`} alt="" />
            </div>
            <div className="pm-kpi">
                <div><strong>{counts.totalWip.toLocaleString("en-IN")}</strong><span>Total WIP (Units)</span></div>
                <img src={`${ICONS}/wip.svg`} alt="" />
            </div>
            <div className="pm-kpi">
                <div><strong>{counts.totalQueue.toLocaleString("en-IN")}</strong><span>Total Queue (Waiting)</span></div>
                <img src={`${ICONS}/queue.svg`} alt="" />
            </div>
            <div className="pm-kpi">
                <div><strong>{counts.delayedJobs}</strong><span>Delayed Jobs</span></div>
                <img src={`${ICONS}/delayed.svg`} alt="" />
            </div>
            <div className="pm-kpi">
                <div><strong>{counts.avgLeadTime}</strong><span>Avg Lead Time (Days)</span></div>
                <img src={`${ICONS}/lead.svg`} alt="" />
            </div>
        </div>
    );
}

/* ---------- Work center cards: fully dynamic ---------- */

function JobSelect({ jobs, selected, onSelect, label }) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const text = (job) => `${job.id} - ${job.name}`;
    const options = jobs.filter((j) => text(j).toLowerCase().includes(search.toLowerCase()));
    const close = () => { setOpen(false); setSearch(""); };

    return (
        <div className="pm-select"
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
            onKeyDown={(e) => e.key === "Escape" && close()}>
            <button type="button" className="pm-select-btn" aria-label={`Current job for ${label}`}
                aria-expanded={open} onClick={(e) => { e.currentTarget.focus(); setOpen(!open); }}>
                <span>{selected ? text(selected) : "No job"}</span><span>{open ? "▴" : "▾"}</span>
            </button>

            {open && (
                <div className="pm-menu">
                    <input autoFocus value={search} placeholder="Search Here..." aria-label="Search jobs"
                        onChange={(e) => setSearch(e.target.value)} />
                    {options.map((job) => (
                        <button type="button" key={job.id} onMouseDown={(e) => e.preventDefault()}
                            onClick={() => { onSelect(job.id); close(); }}>
                            {text(job)}
                        </button>
                    ))}
                    {options.length === 0 && <small>No jobs found</small>}
                </div>
            )}
        </div>
    );
}

function Info({ title, value, note }) {
    return (
        <div className="pm-info">
            <span>{title}</span>
            <strong>{value}</strong>
            <small>{note}</small>
        </div>
    );
}

function WorkCenterCard({ center }) {
    const [jobId, setJobId] = useState(center.currentJobId);
    const jobs = center.jobs ?? [];
    const job = jobs.find((j) => j.id === jobId) ?? jobs.find((j) => j.id === center.currentJobId);
    const tone = tones[center.status] ?? "green";

    return (
        <div className="pm-box pm-card">
            <div className="pm-card-head">
                <h3>{center.name}</h3>
                <span className={`pm-badge ${tone}`}>{center.status}</span>
            </div>

            <div className="pm-job">
                <b>Current Job</b>
                <JobSelect jobs={jobs} selected={job} onSelect={setJobId} label={center.name} />
                <div className="pm-job-meta">
                    <span>Quantity: <b>{job?.quantity ?? 0} pcs</b></span>
                    <span>Progress: <b>{job?.progress ?? 0}%</b></span>
                </div>
                <div className="pm-track">
                    <div className={`pm-progress ${tone}`} style={{ width: `${job?.progress ?? 0}%` }} />
                </div>
            </div>

            <div className="pm-info-grid">
                <Info title="Next Job" value={center.nextJob?.id ?? "-"} note={center.nextJob?.note} />
                <Info title="Queue Waiting" value={`${center.queue} pcs`} note={`${center.batches} ${center.batches === 1 ? "batch" : "batches"}`} />
                <Info title="Avg. Lead Time" value={`${center.leadTime} days`} note="Process to finish" />
                <Info title="Avg. Cycle Time" value={`${center.cycleTime} days`} note="Per operation" />
            </div>

            <div className="pm-info">
                <span>Schedule</span>
                <strong>Due: {center.due} → Forecast: {center.forecast}</strong>
                <small className={center.delayDays > 0 ? "pm-late" : "pm-ok"}>
                    {center.delayDays > 0 ? `⚠ ${center.delayDays} day delay` : "✅ On schedule"}
                </small>
            </div>
        </div>
    );
}

function Legend() {
    return (
        <div className="pm-box pm-legend">
            {legend.map(([color, label]) => (
                <span key={label}><i style={{ background: color }} />{label}</span>
            ))}
        </div>
    );
}

/* ---------- Main component ---------- */

export default function ProductionDashboard() {
    // When the API is ready, update these with setCounts and setCenters
    const [counts] = useState(sampleCounts);
    const [centers] = useState(sampleCenters);

    return (
        <>
            <Header />
            <div className="pm-page">
                <TopBar />
                <KpiCards counts={counts} />
                <div className="pm-grid">
                    {centers.length === 0 && <p>No work centers found</p>}
                    {centers.map((c) => <WorkCenterCard key={c.id} center={c} />)}
                </div>
                <Legend />
            </div>
            <Footer />
        </>
    );
}