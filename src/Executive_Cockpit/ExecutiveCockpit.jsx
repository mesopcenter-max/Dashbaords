import "./ExecutiveCockpit.css";
import Header from "../Components/Header/Header";
import BackButton from "../Components/BackButton/BackButton";
    
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import Footer from "../Components/Footer/Footer";

function Chart({ values, labels, target }) {
  const chartData = labels.map((month, index) => ({
    month,
    actual: values[index],
    target,
  }));

  return (
    <div className="ec-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 20,
            right: 25,
            left: 5,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e5e7eb"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tick={{ fill: "#8b8f98", fontSize: 12 }}
            axisLine={{ stroke: "#d1d5db" }}
            tickLine={false}
            interval={0}
          />

          <YAxis
            domain={[80, 100]}
            tick={{ fill: "#8b8f98", fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
            axisLine={false}
            tickLine={false}
            width={45}
          />

          <Tooltip
            contentStyle={{
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "10px",
              fontSize: "12px",
            }}
            labelStyle={{
              color: "#374151",
              fontWeight: "600",
              marginBottom: "5px",
            }}
            formatter={(value, name) => [
              `${value}%`,
              name === "actual" ? "Actual Performance" : "Target",
            ]}
          />

          {/* Target Line */}

          <ReferenceLine
            y={target}
            stroke="#facc15"
            strokeWidth={2}
            strokeDasharray="5 5"
            label={{
              value: `Target ${target}%`,
              position: "insideTopRight",
              fill: "#ca8a04",
              fontSize: 12,
            }}
          />

          {/* Actual Performance Line */}

          <Line
            type="monotone"
            dataKey="actual"
            stroke="#16a34a"
            strokeWidth={3}
            dot={{
              r: 4,
              fill: "#16a34a",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 7,
              fill: "#16a34a",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function ExecutiveCockpit() {
  const performance = {
    title: "Techlong – Water",
    subtitle: "Independence 1L PET",

    labels: [
      "Jan 25",
      "Feb 25",
      "Mar 25",
      "Apr 25",
      "May 25",
      "Jun 25",
      "Jul 25",
      "Aug 25",
      "Sep 25",
      "Oct 25",
      "Nov 25",
      "Dec 25",
    ],

    values: [85, 84, 85, 85, 86, 88, 93, 94, 92, 92, 91, 91],

    target: 87,
  };

  const qcData = {
    status: "Pass",
    lastChecked: "11:45 AM",
  };

  const downtimeData = [
    {
      process: "Ring Rolling",
      queue: "245 pcs",
      waitTime: "2.3 days",
    },
    {
      process: "Heat Treatment",
      queue: "180 pcs",
      waitTime: "1.5 days",
    },
  ];

  const metricData = [
    { label: "Line Speed", value: "600 BPM" },
    { label: "Target Speed", value: "600 BPM" },
    { label: "Planned Output", value: "16.5K Cases" },
    { label: "Actual Output", value: "16.8K Cases" },
    { label: "Achievement", value: "101.8% vs Plan" },
  ];

  const cls = (s) => s.toLowerCase().replace(/[^a-z]/g, "");

  const deliveryRisks = [
    {
      wo: "FD-101",
      customerDate: "25-May 2026",
      prediction: "23-May 2026",
      risk: "Delayed",
    },
    {
      wo: "FD-102",
      customerDate: "25-May 2026",
      prediction: "25-May 2026",
      risk: "On-time",
    },
    {
      wo: "FD-103",
      customerDate: "27-May 2026",
      prediction: "27-May 2026",
      risk: "On-time",
    },
    {
      wo: "FD-104",
      customerDate: "29-May 2026",
      prediction: "28-May 2026",
      risk: "Delayed",
    },
    {
      wo: "FD-105",
      customerDate: "29-May 2026",
      prediction: "28-May 2026",
      risk: "At Risk",
    },
    {
      wo: "FD-106",
      customerDate: "29-May 2026",
      prediction: "28-May 2026",
      risk: "At Risk",
    },
    {
      wo: "FD-101",
      customerDate: "25-May 2026",
      prediction: "23-May 2026",
      risk: "Delayed",
    },
    {
      wo: "FD-102",
      customerDate: "25-May 2026",
      prediction: "25-May 2026",
      risk: "On-time",
    },
    {
      wo: "FD-103",
      customerDate: "27-May 2026",
      prediction: "27-May 2026",
      risk: "On-time",
    },
    {
      wo: "FD-104",
      customerDate: "29-May 2026",
      prediction: "28-May 2026",
      risk: "Delayed",
    },
    {
      wo: "FD-105",
      customerDate: "29-May 2026",
      prediction: "28-May 2026",
      risk: "At Risk",
    },
    {
      wo: "FD-106",
      customerDate: "29-May 2026",
      prediction: "28-May 2026",
      risk: "At Risk",
    },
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

  return (
    <>
      <Header />

      <div className="ec-page">
        <div className="ec-topbar">
          <div style={{ display: "flex", alignItems: "center" }}>
            <BackButton />
            <div className="ec-title">Executive Cockpit</div>
          </div>

          <div className="ec-actions">
            <button
              className="ec-btn"
              onClick={() => window.location.reload()}
              title="Refresh"
            >
              <img
                src="/Executive_Cockpit/refresh_icon.svg"
                alt="Refresh"
              />
            </button>

            <button className="ec-btn ec-btn-export">
              <img src="/Executive_Cockpit/export_icon.svg" alt="" />
              Export
            </button>
          </div>
        </div>

        <div className="ec-kpis">
          <div className="ec-kpi">
            <div className="ec-kpi-top">
              <div>
                <div className="ec-kpi-value">245</div>
                <div className="ec-kpi-label">TOTAL ORDERS</div>
              </div>

              <span className="ec-kpi-icon">
                <img
                  src="/Executive_Cockpit/total_orders_icon.svg"
                  alt=""
                />
              </span>
            </div>

            <div className="ec-bar">
              <div style={{ width: "50%" }} />
            </div>
          </div>

          <div className="ec-kpi">
            <div className="ec-kpi-top">
              <div>
                <div className="ec-kpi-value">95%</div>
                <div className="ec-kpi-label">ON-TIME DELIVERY (OTD)</div>
              </div>

              <span className="ec-kpi-icon">
                <img src="/Executive_Cockpit/otd-icon.svg" alt="" />
              </span>
            </div>

            <div className="ec-bar">
              <div style={{ width: "28%" }} />
            </div>
          </div>

          <div className="ec-kpi">
            <div className="ec-kpi-top">
              <div>
                <div className="ec-kpi-value">91%</div>
                <div className="ec-kpi-label">PRODUCTION</div>
              </div>

              <span className="ec-kpi-icon">
                <img src="/Executive_Cockpit/prod_icon.svg" alt="" />
              </span>
            </div>

            <div className="ec-bar">
              <div style={{ width: "50%" }} />
            </div>
          </div>

          <div className="ec-kpi">
            <div className="ec-kpi-top">
              <div>
                <div className="ec-kpi-value">88%</div>
                <div className="ec-kpi-label">CAPACITY UTILIZATION</div>
              </div>

              <span className="ec-kpi-icon">
                <img src="/Executive_Cockpit/capacity_icon.svg" alt="" />
              </span>
            </div>

            <div className="ec-bar">
              <div style={{ width: "50%" }} />
            </div>
          </div>
        </div>

        <div className="ec-row">
          <div className="ec-card">
            <h3>Delivery Risk Prediction</h3>

            <div className="ec-risk-head">
              <span>WO</span>
              <span>Customer Date</span>
              <span>Prediction</span>
              <span>Risk</span>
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

            <div className="ec-risk-list">
              {lineStatus.map((l) => (
                <div className="ec-line" key={l.name}>
                  <span>{l.name}</span>

                  <div className="ec-track">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>

                  <b className={cls(l.status)}>{l.count}</b>

                  <span className={`ec-tag ${cls(l.status)}`}>{l.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ec-card">
          <div className="ec-perf-head">
            <div>
              <h3>{performance.title}</h3>
              <em>{performance.subtitle}</em>
            </div>

            <div className="ec-perf-right">
              <span className="ec-running">✔ Running</span>
            </div>
          </div>

          <Chart
            values={performance.values}
            labels={performance.labels}
            target={performance.target}
          />

          <div className="ec-info">
            <div className="ec-qc">
              <h4 className="green">QC Status</h4>

              <p>{qcData.status}</p>

              <p className="muted">Last checked: {qcData.lastChecked}</p>
            </div>

            <div className="ec-downtime">
              <h4 className="red">Top Downtimes</h4>

              {downtimeData.map((d, i) => (
                <p key={i}>
                  {i + 1}. {d.process} - Queue: {d.queue} | Wait time:{" "}
                  {d.waitTime}
                </p>
              ))}
            </div>
          </div>

          <div className="ec-metrics">
            {metricData.map((m) => (
              <div className="ec-metric" key={m.label}>
                <div>{m.label}</div>

                <b>{m.value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default ExecutiveCockpit;
