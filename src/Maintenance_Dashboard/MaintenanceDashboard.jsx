import { useState, useEffect } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import "./MaintenanceDashboard.css";



const forecastData = [
    { month: "JAN", value: 52 }, { month: "FEB", value: 72 },
    { month: "MAR", value: 110 }, { month: "APR", value: 85 },
    { month: "MAY", value: 165 }, { month: "JUN", value: 58 },
    { month: "JUL", value: 91 }, { month: "AUG", value: 124 },
    { month: "SEP", value: 65 }, { month: "OCT", value: 52 },
    { month: "NOV", value: 85 }, { month: "DEC", value: 151 },
];

const lineItems = [
    { id: 1, partName: "Hydraulic Seal Kit V-3", machineId: "FP-001", quantity: 2, unit: "Units", urgency: "Urgent" },
    { id: 2, partName: "High-Pressure Valve", machineId: "FP-001", quantity: 1, unit: "Unit", urgency: "Urgent" },
    { id: 3, partName: "Spindle Lubricant X-50", machineId: "MC-B12", quantity: 5, unit: "Litres", urgency: "On Track" },
    { id: 4, partName: "Filtration Unit B", machineId: "FP-001", quantity: 4, unit: "Units", urgency: "On Track" },
    // sample row to test pagination
    { id: 5, partName: "Drive Belt T-8", machineId: "AR-001", quantity: 3, unit: "Units", urgency: "On Track" },
];

const PAGE_SIZE = 4;

function LiveClock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    return <span className="md-live">● LIVE | {time.toLocaleTimeString("en-IN")}</span>;
}

function TopBar() {
    return (
        <div className="md-topbar">
            <div style={{display :"flex", alignItems: "center"}}>
                <div style={{ display: "flex", alignItems: "center" , gap: "6px" }}>
                    <img style={{height: "15px"}} src="/home.svg" alt="" />
                    <img style={{height: "10px"}} src="/right-Icon.svg" alt="" />
                </div>
                <b className="md-page-title">Maintenance Dashboard</b>
            </div>
            <LiveClock />
        </div>
    );
}

/* ---------- KPI cards ---------- */

function KpiCards() {
    return (
        <div className="md-display-card canvas">
            {/* Total Maintenance Tasks */}
            <div className="md-card">
                <div className="md-card-top">
                    <div className="md-icon blue">
                        <img src="/Maintainance_Dashboard/file-icon.svg" alt="" />
                    </div>
                    <span className="md-status green">+12.5%</span>
                </div>
                <div className="md-card-content">
                    <p className="md-card-title">Total Maintenance Tasks</p>
                    <div className="md-card-value">
                        <span>148</span>
                        <span>Tasks</span>
                    </div>
                </div>
                <div className="md-progress">
                    <div className="md-progress-fill blue-fill" style={{ width: "75%" }} />
                </div>
            </div>

            {/* Active Breakdowns */}
            <div className="md-card">
                <div className="md-card-top">
                    <div className="md-icon">
                        <img src="/Maintainance_Dashboard/critical-icon.svg" alt="" />
                    </div>
                    <span className="md-status red">CRITICAL</span>
                </div>
                <div className="md-card-content">
                    <p className="md-card-title">Active Breakdowns</p>
                    <div className="md-card-value">
                        <span>04</span>
                        <span>Active</span>
                    </div>
                </div>
                <div className="md-progress">
                    <div className="md-progress-fill red-fill" style={{ width: "20%" }} />
                </div>
            </div>

            {/* Spare Parts Requests */}
            <div className="md-card">
                <div className="md-card-top">
                    <div className="md-icon">
                        <img src="/Maintainance_Dashboard/checked-file-icon.svg" alt="" />
                    </div>
                    <span className="md-status gray">Pending</span>
                </div>
                <div className="md-card-content">
                    <p className="md-card-title">Spare Parts Requests</p>
                    <div className="md-card-value">
                        <span>32</span>
                        <span>Requests</span>
                    </div>
                </div>
                <div className="md-progress">
                    <div className="md-progress-fill dark-fill" style={{ width: "45%" }} />
                </div>
            </div>

            {/* Critical Parts Alert */}
            <div className="md-card">
                <div className="md-card-top">
                    <div className="md-icon">
                        <img src="/Maintainance_Dashboard/alert-icon.svg" alt="" />
                    </div>
                    <span className="md-status orange">Low Stock</span>
                </div>
                <div className="md-card-content">
                    <p className="md-card-title">Critical Parts Alert</p>
                    <div className="md-card-value">
                        <span>07</span>
                        <span>SKUs</span>
                    </div>
                </div>
                <div className="md-progress">
                    <div className="md-progress-fill orange-fill" style={{ width: "60%" }} />
                </div>
            </div>
        </div>
    );
}

/* ---------- Machine actions (static) ---------- */

function MachineActions() {
    const [open, setOpen] = useState("");
    const toggle = (name) => setOpen(open === name ? "" : name);

    return (
        <div className="md-panel">
            <div className="md-panel-head">
                <div>
                    <h3>Machine Actions Pending</h3>
                    <p>Spare material requisition required</p>
                </div>
                <img src="/Maintainance_Dashboard/machine.svg" alt="" />
            </div>

            {/* Forge Press */}
            <div className="md-machine">
                <button type="button" className="md-machine-head" aria-expanded={open === "forge"} onClick={() => toggle("forge")}>
                    <div className="md-img-cont">
                        <img src="/Maintainance_Dashboard/forge.svg" alt="" />
                        <span>
                            <strong>Forge Press #1</strong>
                            <small>FP-001 Line</small>
                        </span>
                    </div>
                    
                    <span className="md-machine-right">
                        <span className="md-status red">3 Items</span>
                        <span className={`md-arrow ${open === "forge" ? "open" : ""}`}>▾</span>
                    </span>
                </button>
                {open === "forge" && (
                    <div className="md-dropdown">
                        <p>Hydraulic Seal Kit V-3 - 02 Units</p>
                        <p>High-Pressure Valve - 01 Unit</p>
                        <p>Filtration Unit B - 04 Units</p>
                    </div>
                )}
            </div>

            {/* Machining Center */}
            <div className="md-machine">
                <button type="button" className="md-machine-head" aria-expanded={open === "machining"} onClick={() => toggle("machining")}>
                    <div className="md-img-cont">
                        <img src="/Maintainance_Dashboard/machine-center.svg" alt="" />
                        <span>
                            <strong>Machining Center B-12</strong>
                            <small>MC-B Line</small>
                        </span>
                    </div>

                    <span className="md-machine-right">
                        <span className="md-status orange">1 Item</span>
                        <span className={`md-arrow ${open === "machining" ? "open" : ""}`}>▾</span>
                    </span>
                </button>
                {open === "machining" && (
                    <div className="md-dropdown">
                        <p>Spindle Lubricant X-50 - 05 Litres</p>
                    </div>
                )}
            </div>

            {/* Assembly Row */}
            <div className="md-machine">
                <button type="button" className="md-machine-head" aria-expanded={open === "assembly"} onClick={() => toggle("assembly")}>
                    <div className="md-img-cont">
                        <img src="/Maintainance_Dashboard/assembly.svg" alt="" />
                        <span>
                            <strong>Assembly Row A</strong>
                            <small>AR-Main Row</small>
                        </span>
                    </div>

                    <span className="md-machine-right">
                        <span className="md-status green">Stable</span>
                        <span className={`md-arrow ${open === "assembly" ? "open" : ""}`}>▾</span>
                    </span>
                </button>
                {open === "assembly" && (
                    <div className="md-dropdown">
                        <p>No spare parts required</p>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ---------- Forecast chart ---------- */

function ForecastChart({ data }) {
    return (
        <div className="md-panel">
            <div className="md-panel-head">
                <div>
                    <h3>Equipment Initialisation Forecast</h3>
                    <p>Projected material demand over next 12 months</p>
                </div>

                <div className="md-date">
                    <span className="md-year">2026</span>
                    <img src="/Maintainance_Dashboard/Date.svg" alt="" />
                </div>
                
            </div>
            <ResponsiveContainer width="100%" height={220}>
                <BarChart data={data} margin={{ left: -25 }}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={10} />
                    <YAxis
                        domain={[0, (max) => Math.max(200, Math.ceil(max / 50) * 50)]}
                        axisLine={false}
                        tickLine={false}
                        fontSize={10}
                    />
                    <Tooltip cursor={false} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {data.map((d) => (
                            <Cell key={d.month} fill={d.value >= 120 ? "#bfd3fb" : "#e3ebfd"} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

/* ---------- Line items table ---------- */

function LineItemsTable({ items }) {
    const [page, setPage] = useState(1);
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    const current = Math.min(page, totalPages);
    const start = (current - 1) * PAGE_SIZE;
    const rows = items.slice(start, start + PAGE_SIZE);

    return (
        <div className="md-panel md-table-panel">
            <div className="md-panel-head">
                <h3>Line Items <span className="md-count">{items.length} Active</span></h3>
            </div>

            <div className="md-table-wrap">
                <table className="md-table">
                    <thead>
                        <tr>
                            <th>PART NAME</th>
                            <th>MACHINE ID</th>
                            <th>QUANTITY</th>
                            <th>URGENCY</th>
                            <th>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length === 0 && (
                            <tr><td colSpan={5}>No items found</td></tr>
                        )}
                        {rows.map((item) => {
                            const urgent = item.urgency === "Urgent";
                            return (
                                <tr key={item.id}>
                                    <td><strong>{item.partName}</strong></td>
                                    <td>{item.machineId}</td>
                                    <td>{String(item.quantity).padStart(2, "0")} {item.unit}</td>
                                    <td>
                                        <span className={`md-status ${urgent ? "red" : "blue-badge"}`}>
                                            ● {item.urgency}
                                        </span>
                                    </td>
                                    <td>
                                        <button type="button" className={`md-action ${urgent ? "primary" : ""}`}>
                                            {urgent ? "Process" : "Details"}
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="md-pagination">
                <button type="button" aria-label="First page" disabled={current === 1} onClick={() => setPage(1)}>«</button>
                <button type="button" aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)}>‹</button>
                <span>{items.length ? start + 1 : 0} to {start + rows.length} of {items.length}</span>
                <button type="button" aria-label="Next page" disabled={current === totalPages} onClick={() => setPage(current + 1)}>›</button>
                <button type="button" aria-label="Last page" disabled={current === totalPages} onClick={() => setPage(totalPages)}>»</button>
            </div>
        </div>
    );
}

/* ---------- Main component ---------- */

export default function MaintenanceDashboard() {
    return (
        <>
        <Header/>
        <TopBar />
            <KpiCards />
            <div className="md-sections">
                <div className="md-middle">
                    <MachineActions />
                    <ForecastChart data={forecastData} />
                </div>
                <LineItemsTable items={lineItems} />
            </div>
        <Footer/>
        </>
    );
}