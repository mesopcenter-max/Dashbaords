import { useNavigate } from "react-router-dom";
import "./Home.css";

/* Simple line icons (24x24) so every card looks consistent */
const ICONS = {
  cockpit: (<><path d="M4 19a8 8 0 1 1 16 0" /><path d="M12 19l4-7" /><circle cx="12" cy="19" r="1.2" /></>),
  maintenance: (<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.6-.6-2.2z" />),
  bottleneck: (<path d="M4 4h16l-6 8v6l-4 2v-8z" />),
  supervisor: (<><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 11l2 2 4-4" /></>),
  review: (<><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></>),
  production: (<path d="M3 21V11l6 3V9l6 3V5h6v16z" />),
  oee: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  twin: (<><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 17l9 5 9-5" /></>),
};

const DASHBOARDS = [
  { path: "/ExecutiveCockpit", title: "Executive Cockpit", desc: "Orders, delivery and capacity across the plant at a glance.", icon: "cockpit" },
  { path: "/MaintenanceDashboard", title: "Maintenance Dashboard", desc: "Maintenance tasks, machine actions and spares forecast.", icon: "maintenance" },
  { path: "/BottleneckDashboard", title: "Bottleneck Dashboard", desc: "Queues, wait times and bottleneck ranking by work center.", icon: "bottleneck" },
  { path: "/SupervisorDashboard", title: "Supervisor Dashboard", desc: "Workload forecast and planning for work centers.", icon: "supervisor" },
  { path: "/ManagementReviewDashboard", title: "Management Review Dashboard", desc: "KPIs, orders and delays for management reporting.", icon: "review" },
  { path: "/ProductionDashboard", title: "Production Dashboard", desc: "Live status of production work centers.", icon: "production" },
  { path: "/OEEDashboard", title: "OEE Dashboard", desc: "OEE, losses and shift performance analytics.", icon: "oee" },
  { path: "/ProductionFlow", title: "Digital Twin | Plant Visualization", desc: "Plant visualization across every production stage.", icon: "twin" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <main className="home-page">
      <div className="home-intro">
        <h1 className="home-heading">Dashboards</h1>
        <p className="home-sub">Select a dashboard to open it</p>
      </div>

      <div className="home-grid">
        {DASHBOARDS.map((d, i) => (
          <button
            type="button"
            key={d.path}
            className="home-card"
            style={{ "--i": i }}
            onClick={() => navigate(d.path)}
          >
            <span className="home-card-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ICONS[d.icon]}
              </svg>
            </span>

            <span className="home-card-body">
              <span className="home-card-title">{d.title}</span>
              <span className="home-card-desc">{d.desc}</span>
            </span>

            <img className="home-card-arrow" src="/right-Icon.svg" alt="" />
          </button>
        ))}
      </div>
    </main>
  );
}

export default Home;