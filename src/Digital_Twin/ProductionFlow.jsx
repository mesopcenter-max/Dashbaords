import React, { useRef, useState } from "react";
import "./ProductionFlow.css";
import ExecutiveCockpit from "../Executive_Cockpit/ExecutiveCockpit";
import Header from "../Components/Header/Header";
import PlanningMachines from "../Planning/PlanningMachines";
import HeatTreatmentMachines from "../HeatTreatment/HeatTreatmentMachines";
import DispatchControl from "../DispatchControl/DispatchControl";
import Footer from "../Components/Footer/Footer";
import BackButton from "../Components/BackButton/BackButton";
import PurchaseAnalytics from "../PurchaseAnalytics/PurchaseAnalytics";

const Svg = ({ children }) => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ICONS = {
  tag: (
    <Svg>
      <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" />
      <circle cx="8" cy="8" r="1.4" />
    </Svg>
  ),
  clipboard: (
    <Svg>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4h6v3H9z" />
    </Svg>
  ),
  search: (
    <Svg>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l5 5" />
    </Svg>
  ),
  scan: (
    <Svg>
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
      <path d="M12 8l3.5 2v4L12 16l-3.5-2v-4z" />
    </Svg>
  ),
  building: (
    <Svg>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" />
    </Svg>
  ),
  gear: (
    <Svg>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3l1.6 2.4 2.8-.6.8 2.8 2.7 1-.6 2.8L21 12l-2.7 1.6.6 2.8-2.8.8-1 2.7-2.8-.6L12 21l-1.6-2.4-2.8.6-.8-2.8-2.7-1 .6-2.8L3 12l2.7-1.6-.6-2.8 2.8-.8 1-2.7 2.8.6z" />
    </Svg>
  ),
  bolt: (
    <Svg>
      <path d="M13 3L5 13h6l-1 8 8-10h-6z" />
    </Svg>
  ),
  flask: (
    <Svg>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
      <path d="M8 15h8" />
    </Svg>
  ),
  stamp: (
    <Svg>
      <path d="M10 3h4v6l3 3v2H7v-2l3-3z" />
      <path d="M5 21h14" />
    </Svg>
  ),
  swap: (
    <Svg>
      <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
    </Svg>
  ),
};

const STAGES = [
  {
    key: "purchase",
    title: "Purchase",
    job: "FO-100",
    qty: 46,
    icon: "tag",
    bg: "#e8e4fc",
    border: "#d3cdf7",
    accent: "#3b82f6",
  },
  {
    key: "planning",
    title: "Planning / APS",
    job: "FO-101",
    qty: 46,
    icon: "clipboard",
    bg: "#e8e4fc",
    border: "#d3cdf7",
    accent: "#3b82f6",
  },
  {
    key: "stores",
    title: "Stores Inspection",
    job: "FO-102",
    qty: 135,
    icon: "search",
    bg: "#dff7f5",
    border: "#a9ece3",
    accent: "#2dd4bf",
  },
  {
    key: "rm-cutting",
    title: "Raw Material Cutting",
    job: "FO-103",
    qty: 231,
    icon: "scan",
    bg: "#e6f5ea",
    border: "#b6e8c6",
    accent: "#22c55e",
  },
  {
    key: "forge",
    title: "Forge Shop",
    job: "FO-104",
    qty: 78,
    icon: "building",
    bg: "#fbeaec",
    border: "#f7cfd6",
    accent: "#f472b6",
  },
  {
    key: "machining",
    title: "Machining",
    job: "FO-105",
    qty: 308,
    icon: "gear",
    bg: "#f8e8fb",
    border: "#ecc9f5",
    accent: "#a855f7",
  },
  {
    key: "heat-treatment",
    title: "Heat Treatment",
    job: "FO-106",
    qty: 178,
    icon: "bolt",
    bg: "#efe6fc",
    border: "#d9cdf7",
    accent: "#4f46e5",
  },
  {
    key: "laboratory",
    title: "Laboratory",
    job: "FO-107",
    qty: 66,
    icon: "flask",
    bg: "#fceae8",
    border: "#f7cdc8",
    accent: "#ef4444",
  },
  {
    key: "inspection",
    title: "Inspection",
    job: "FO-107",
    qty: 66,
    icon: "stamp",
    bg: "#fceae8",
    border: "#f7cdc8",
    accent: "#ef4444",
  },
  {
    key: "dispatch",
    title: "Dispatch",
    job: "DIS-101",
    qty: 42,
    icon: "swap",
    bg: "#e8f0f8",
    border: "#bcd3ea",
    accent: "#0284c7",
  },
];

const StagePlaceholder = ({ stage }) => (
  <div className="pf-placeholder">
    {/* <small><ExecutiveCockpit/></small> */}
  </div>
);

const PurchasePage = (p) => <PurchaseAnalytics/>;
const PlanningPage = (p) => <PlanningMachines />;
const StoresPage = (p) => <StagePlaceholder {...p} />;
const RmCuttingPage = (p) => <StagePlaceholder {...p} />;
const ForgePage = (p) => <StagePlaceholder {...p} />;
const MachiningPage = (p) => <StagePlaceholder {...p} />;
const HeatTreatmentPage = (p) => <HeatTreatmentMachines />;
const LaboratoryPage = (p) => <StagePlaceholder {...p} />;
const InspectionPage = (p) => <StagePlaceholder {...p} />;
const DispatchPage = (p) => <DispatchControl />;

const STAGE_PAGES = {
  purchase: PurchasePage,
  planning: PlanningPage,
  stores: StoresPage,
  "rm-cutting": RmCuttingPage,
  forge: ForgePage,
  machining: MachiningPage,
  "heat-treatment": HeatTreatmentPage,
  laboratory: LaboratoryPage,
  inspection: InspectionPage,
  dispatch: DispatchPage,
};

export default function ProductionFlow({
  stages = STAGES,
  pages = STAGE_PAGES,
  defaultStage,
  onChange,
}) {
  const [activeKey, setActiveKey] = useState(defaultStage || stages[0]?.key);
  const tabRefs = useRef({});

  const activeStage = stages.find((s) => s.key === activeKey) || stages[0];
  const ActivePage = pages[activeStage?.key] || StagePlaceholder;

  const select = (stage) => {
    setActiveKey(stage.key);
    onChange?.(stage);
  };

  // arrow-key navigation between cards
  const handleKeyDown = (e, index) => {
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % stages.length;
    if (e.key === "ArrowLeft")
      next = (index - 1 + stages.length) % stages.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = stages.length - 1;
    if (next === null) return;

    e.preventDefault();
    const stage = stages[next];
    select(stage);
    tabRefs.current[stage.key]?.focus();
  };

  return (
    <>
    <Header/>
      <section className="pf-wrapper">
        <div className="pf-backbar">
          <BackButton />
        </div>
        {/* ===== Top stage bar ===== */}
        <div className="pf-bar" role="tablist" aria-label="Production stages">
          {stages.map((stage, index) => {
            const isActive = stage.key === activeStage.key;
            return (
              <button
                key={stage.key}
                ref={(el) => (tabRefs.current[stage.key] = el)}
                type="button"
                role="tab"
                id={`pf-tab-${stage.key}`}
                aria-selected={isActive}
                aria-controls="pf-panel"
                tabIndex={isActive ? 0 : -1}
                className={`pf-card ${isActive ? "pf-card-active" : ""}`}
                style={{
                  "--pf-bg": stage.bg,
                  "--pf-border": stage.border,
                  "--pf-accent": stage.accent,
                }}
                onClick={() => select(stage)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                <span className="pf-icon">{ICONS[stage.icon]}</span>

                <span className="pf-meta">
                  JOB: {stage.job} | QTY: {stage.qty}
                </span>

                <span className="pf-title">{stage.title}</span>
              </button>
            );
          })}
        </div>

        {/* ===== Selected page ===== */}
        <div
          id="pf-panel"
          className="pf-panel"
          role="tabpanel"
          aria-labelledby={`pf-tab-${activeStage.key}`}
        >
          <ActivePage stage={activeStage} />
        </div>
      </section>
      <Footer/>
    </>
  );
}
