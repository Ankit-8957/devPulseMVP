import { useState, useMemo } from "react";

const DEVELOPERS = {
  "DEV-001": { id: "DEV-001", name: "Ava Chen", team: "Payments API", level: "SDE2", service_type: "backend", manager: "Rina Kapoor", initials: "AC" },
  "DEV-002": { id: "DEV-002", name: "Noah Patel", team: "Payments API", level: "SDE1", service_type: "backend", manager: "Rina Kapoor", initials: "NP" },
  "DEV-006": { id: "DEV-006", name: "Ishan Mehta", team: "Payments API", level: "SDE3", service_type: "backend", manager: "Rina Kapoor", initials: "IM" },
  "DEV-003": { id: "DEV-003", name: "Mia Lopez", team: "Checkout Web", level: "SDE1", service_type: "frontend", manager: "Samir Gupta", initials: "ML" },
  "DEV-004": { id: "DEV-004", name: "Lucas Reed", team: "Checkout Web", level: "SDE2", service_type: "frontend", manager: "Samir Gupta", initials: "LR" },
  "DEV-008": { id: "DEV-008", name: "Zara Khan", team: "Checkout Web", level: "SDE1", service_type: "frontend", manager: "Samir Gupta", initials: "ZK" },
  "DEV-005": { id: "DEV-005", name: "Emma Roy", team: "Mobile Growth", level: "SDE1", service_type: "mobile", manager: "Priya Nair", initials: "ER" },
  "DEV-007": { id: "DEV-007", name: "Owen Brooks", team: "Mobile Growth", level: "SDE2", service_type: "mobile", manager: "Priya Nair", initials: "OB" },
};

const METRICS = {
  "DEV-001": {
    "2026-03": { issues_done: 2, cycle_time: 4.0, lead_time: 2.4, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
    "2026-04": { issues_done: 2, cycle_time: 3.9, lead_time: 3.3, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
  },
  "DEV-002": {
    "2026-03": { issues_done: 2, cycle_time: 5.9, lead_time: 4.3, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
    "2026-04": { issues_done: 2, cycle_time: 5.4, lead_time: 3.8, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.5, bugs_escaped: 1 },
  },
  "DEV-006": {
    "2026-03": { issues_done: 2, cycle_time: 3.8, lead_time: 2.3, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
    "2026-04": { issues_done: 2, cycle_time: 3.7, lead_time: 2.4, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.5, bugs_escaped: 1 },
  },
  "DEV-003": {
    "2026-03": { issues_done: 2, cycle_time: 4.0, lead_time: 3.9, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.5, bugs_escaped: 1 },
    "2026-04": { issues_done: 2, cycle_time: 3.0, lead_time: 3.5, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
  },
  "DEV-004": {
    "2026-03": { issues_done: 2, cycle_time: 3.9, lead_time: 2.1, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
    "2026-04": { issues_done: 2, cycle_time: 3.5, lead_time: 2.9, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
  },
  "DEV-008": {
    "2026-03": { issues_done: 2, cycle_time: 3.8, lead_time: 3.1, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
    "2026-04": { issues_done: 2, cycle_time: 3.9, lead_time: 3.4, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.5, bugs_escaped: 1 },
  },
  "DEV-005": {
    "2026-03": { issues_done: 2, cycle_time: 5.9, lead_time: 5.0, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.5, bugs_escaped: 1 },
    "2026-04": { issues_done: 2, cycle_time: 6.5, lead_time: 4.7, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
  },
  "DEV-007": {
    "2026-03": { issues_done: 2, cycle_time: 4.6, lead_time: 4.3, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.5, bugs_escaped: 1 },
    "2026-04": { issues_done: 2, cycle_time: 4.8, lead_time: 3.6, deployment_frequency: 2, pr_throughput: 2, bug_rate: 0.0, bugs_escaped: 0 },
  },
};

const MONTHS = ["2026-03", "2026-04"];
const MONTH_LABELS = { "2026-03": "Mar 2026", "2026-04": "Apr 2026" };

function getStatus(metric, value) {
  if (value === null || value === undefined) return "neutral";
  if (metric === "cycle_time") return value <= 4 ? "good" : value <= 6 ? "warn" : "bad";
  if (metric === "lead_time") return value <= 3 ? "good" : value <= 5 ? "warn" : "bad";
  if (metric === "bug_rate") return value === 0 ? "good" : value <= 0.3 ? "warn" : "bad";
  if (metric === "deployment_frequency") return value >= 4 ? "good" : value >= 2 ? "warn" : "bad";
  if (metric === "pr_throughput") return value >= 4 ? "good" : value >= 2 ? "warn" : "bad";
  return "neutral";
}

function getDelta(prev, curr) {
  if (prev === null || curr === null) return null;
  return ((curr - prev) / prev) * 100;
}

function generateInterpretation(dev, metrics, month) {
  const m = metrics[month];
  const prevMonth = month === "2026-04" ? "2026-03" : null;
  const pm = prevMonth ? metrics[prevMonth] : null;
  const lines = [];

  if (m.bug_rate > 0 && m.cycle_time > 5) {
    lines.push({ type: "warn", text: `Cycle time is elevated at ${m.cycle_time} days — this can happen when complex work is being tackled or there are review bottlenecks. The escaped bug also suggests some issues may have been under-tested before merge.` });
  } else if (m.bug_rate > 0) {
    lines.push({ type: "warn", text: `One bug escaped to production this month. This is a signal worth looking into — edge cases or thin test coverage could be the root cause.` });
  } else if (m.cycle_time <= 4 && m.lead_time <= 3) {
    lines.push({ type: "good", text: `Solid delivery health this month — cycle time (${m.cycle_time}d) and lead time (${m.lead_time}d) are both in a healthy range, and no bugs escaped production.` });
  } else if (m.lead_time > 4) {
    lines.push({ type: "warn", text: `Lead time of ${m.lead_time} days is above the target range. This often points to deploy pipeline lag or PRs waiting too long after merge before hitting production.` });
  } else {
    lines.push({ type: "neutral", text: `Metrics look stable this month — ${m.pr_throughput} PRs merged, ${m.deployment_frequency} deployments, and cycle time at ${m.cycle_time} days.` });
  }

  if (pm) {
    const ctDelta = getDelta(pm.cycle_time, m.cycle_time);
    if (ctDelta !== null && Math.abs(ctDelta) > 10) {
      const dir = ctDelta > 0 ? "increased" : "improved";
      lines.push({ type: ctDelta > 0 ? "warn" : "good", text: `Cycle time ${dir} by ${Math.abs(ctDelta).toFixed(0)}% vs last month (${pm.cycle_time}d → ${m.cycle_time}d).` });
    }
    const ltDelta = getDelta(pm.lead_time, m.lead_time);
    if (ltDelta !== null && Math.abs(ltDelta) > 10) {
      const dir = ltDelta > 0 ? "slowed" : "sped up";
      lines.push({ type: ltDelta > 0 ? "warn" : "good", text: `Pipeline ${dir}: lead time went from ${pm.lead_time}d to ${m.lead_time}d.` });
    }
  }

  return lines;
}

function generateNextSteps(dev, metrics, month) {
  const m = metrics[month];
  const steps = [];

  if (m.bug_rate > 0) {
    steps.push({ icon: "🔍", title: "Review the escaped bug", detail: "Pull the bug report and trace it back to the original PR. Identify if it was a missing test, an edge case, or a config issue — and add a regression test." });
  }
  if (m.cycle_time > 5) {
    steps.push({ icon: "⚡", title: "Unblock cycle time", detail: "Check if issues are spending time waiting for review or in QA. If reviews are slow, consider reaching out to potential reviewers early." });
  } else if (m.cycle_time > 4) {
    steps.push({ icon: "📋", title: "Break down larger issues", detail: "Cycle time is slightly elevated. Splitting stories into smaller, focused PRs often helps get feedback faster and reduce end-to-end time." });
  }
  if (m.lead_time > 4) {
    steps.push({ icon: "🚀", title: "Investigate deploy lag", detail: "Lead time is above healthy range. Check if there are queued deployments or CI bottlenecks between PR merge and production." });
  }
  if (steps.length === 0) {
    steps.push({ icon: "✅", title: "Keep the momentum", detail: "Metrics are in a healthy range. Consider sharing a pattern or process that's working well with your team." });
    steps.push({ icon: "📈", title: "Increase deployment cadence", detail: "Shipping more frequently (even smaller changes) reduces risk and keeps feedback loops tight." });
  }
  return steps.slice(0, 2);
}

const statusColors = {
  good: { bg: "#eaf3de", text: "#3B6D11", border: "#97C459" },
  warn: { bg: "#FAEEDA", text: "#854F0B", border: "#EF9F27" },
  bad: { bg: "#FCEBEB", text: "#A32D2D", border: "#F09595" },
  neutral: { bg: "#F1EFE8", text: "#5F5E5A", border: "#B4B2A9" },
};

function StatusDot({ status }) {
  const colors = { good: "#639922", warn: "#BA7517", bad: "#E24B4A", neutral: "#888780" };
  return <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: colors[status], marginRight: 6 }} />;
}

function MetricCard({ label, value, unit, status, prev, metricKey }) {
  const s = statusColors[status];
  const delta = prev !== null && prev !== undefined && value !== null ? getDelta(prev, value) : null;
  return (
    <div style={{ background: "var(--color-background-secondary)", borderRadius: 10, padding: "14px 16px", border: `1.5px solid ${s.border}`, display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 28, fontWeight: 500, color: s.text }}>{value ?? "—"}</span>
        {unit && <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{unit}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <StatusDot status={status} />
        <span style={{ fontSize: 12, color: s.text, background: s.bg, borderRadius: 4, padding: "2px 6px" }}>
          {status === "good" ? "healthy" : status === "warn" ? "watch" : status === "bad" ? "at risk" : "neutral"}
        </span>
        {delta !== null && (
          <span style={{ fontSize: 12, color: Math.abs(delta) < 1 ? "var(--color-text-secondary)" : delta > 0 ? "#854F0B" : "#3B6D11", marginLeft: 4 }}>
            {delta > 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(0)}% vs last mo
          </span>
        )}
      </div>
    </div>
  );
}

function Avatar({ initials, size = 40, colorIndex = 0 }) {
  const bgs = ["#E6F1FB", "#E1F5EE", "#FAEEDA", "#FBEAF0", "#EEEDFE", "#EAF3DE"];
  const txs = ["#185FA5", "#0F6E56", "#854F0B", "#993556", "#534AB7", "#3B6D11"];
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: bgs[colorIndex % bgs.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.34, fontWeight: 500, color: txs[colorIndex % txs.length], flexShrink: 0 }}>
      {initials}
    </div>
  );
}

const DEV_LIST = Object.values(DEVELOPERS);
const devIndex = (id) => DEV_LIST.findIndex(d => d.id === id);

function ICView({ devId, month, setMonth }) {
  const dev = DEVELOPERS[devId];
  const metrics = METRICS[devId];
  const m = metrics[month];
  const prevMonth = month === "2026-04" ? "2026-03" : null;
  const pm = prevMonth ? metrics[prevMonth] : null;
  const interpretation = generateInterpretation(dev, metrics, month);
  const nextSteps = generateNextSteps(dev, metrics, month);

  const metricDefs = [
    { key: "cycle_time", label: "Cycle time", value: m.cycle_time, unit: "days" },
    { key: "lead_time", label: "Lead time", value: m.lead_time, unit: "days" },
    { key: "bug_rate", label: "Bug rate", value: m.bug_rate, unit: "" },
    { key: "deployment_frequency", label: "Deployments", value: m.deployment_frequency, unit: "" },
    { key: "pr_throughput", label: "PRs merged", value: m.pr_throughput, unit: "" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 0 0" }}>
        <Avatar initials={dev.initials} size={48} colorIndex={devIndex(devId)} />
        <div>
          <div style={{ fontSize: 20, fontWeight: 500, color: "var(--color-text-primary)" }}>{dev.name}</div>
          <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{dev.level} · {dev.team} · {dev.service_type}</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {MONTHS.map(mo => (
            <button key={mo} onClick={() => setMonth(mo)} style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${month === mo ? "#185FA5" : "var(--color-border-tertiary)"}`, background: month === mo ? "#E6F1FB" : "var(--color-background-primary)", color: month === mo ? "#185FA5" : "var(--color-text-secondary)", fontSize: 13, fontWeight: month === mo ? 500 : 400, cursor: "pointer" }}>
              {MONTH_LABELS[mo]}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
        {metricDefs.map(md => (
          <MetricCard key={md.key} label={md.label} value={md.value} unit={md.unit} status={getStatus(md.key, md.value)} prev={pm ? pm[md.key] : null} metricKey={md.key} />
        ))}
      </div>

      <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "16px 20px" }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>What the metrics are saying</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {interpretation.map((line, i) => {
            const s = statusColors[line.type] || statusColors.neutral;
            return (
              <div key={i} style={{ display: "flex", gap: 10, padding: "10px 14px", background: s.bg, borderRadius: 8, borderLeft: `3px solid ${s.border}` }}>
                <span style={{ fontSize: 14, color: s.text, lineHeight: 1.6 }}>{line.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "16px 20px" }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>Suggested next steps</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {nextSteps.map((step, i) => (
            <div key={i} style={{ padding: "14px 16px", background: "var(--color-background-secondary)", borderRadius: 10, border: "0.5px solid var(--color-border-tertiary)" }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{step.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 4 }}>{step.title}</div>
              <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>{step.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ManagerView({ month, setMonth }) {
  const teams = {};
  DEV_LIST.forEach(dev => {
    if (!teams[dev.team]) teams[dev.team] = { manager: dev.manager, devs: [] };
    teams[dev.team].devs.push(dev);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 16, fontWeight: 500, color: "var(--color-text-primary)" }}>Team overview</div>
        <div style={{ display: "flex", gap: 6 }}>
          {MONTHS.map(mo => (
            <button key={mo} onClick={() => setMonth(mo)} style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${month === mo ? "#185FA5" : "var(--color-border-tertiary)"}`, background: month === mo ? "#E6F1FB" : "var(--color-background-primary)", color: month === mo ? "#185FA5" : "var(--color-text-secondary)", fontSize: 13, fontWeight: month === mo ? 500 : 400, cursor: "pointer" }}>
              {MONTH_LABELS[mo]}
            </button>
          ))}
        </div>
      </div>

      {Object.entries(teams).map(([teamName, team]) => {
        const teamMetrics = team.devs.map(d => ({ dev: d, m: METRICS[d.id][month] }));
        const avgCycle = (teamMetrics.reduce((s, r) => s + r.m.cycle_time, 0) / teamMetrics.length).toFixed(1);
        const avgLead = (teamMetrics.reduce((s, r) => s + r.m.lead_time, 0) / teamMetrics.length).toFixed(1);
        const totalBugs = teamMetrics.reduce((s, r) => s + r.m.bugs_escaped, 0);
        const totalPRs = teamMetrics.reduce((s, r) => s + r.m.pr_throughput, 0);
        const teamStatus = totalBugs > 1 ? "bad" : totalBugs > 0 ? "warn" : "good";
        const ts = statusColors[teamStatus];

        return (
          <div key={teamName} style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "12px 20px", background: "var(--color-background-secondary)", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              <div>
                <span style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary)" }}>{teamName}</span>
                <span style={{ fontSize: 13, color: "var(--color-text-secondary)", marginLeft: 10 }}>Manager: {team.manager}</span>
              </div>
              <div style={{ display: "flex", gap: 16 }}>
                {[["Avg cycle", avgCycle + "d"], ["Avg lead", avgLead + "d"], ["Bugs escaped", totalBugs], ["PRs merged", totalPRs]].map(([l, v]) => (
                  <div key={l} style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{l}</div>
                    <div style={{ fontSize: 16, fontWeight: 500, color: "var(--color-text-primary)" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ padding: "4px 0" }}>
              {teamMetrics.map(({ dev, m }, i) => {
                const worst = m.bug_rate > 0 ? "warn" : m.cycle_time > 5 ? "warn" : "good";
                const ws = statusColors[worst];
                return (
                  <div key={dev.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 20px", borderTop: i > 0 ? "0.5px solid var(--color-border-tertiary)" : "none" }}>
                    <Avatar initials={dev.initials} size={32} colorIndex={devIndex(dev.id)} />
                    <div style={{ minWidth: 120 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>{dev.name}</div>
                      <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{dev.level}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flex: 1 }}>
                      {[
                        { label: "Cycle", val: m.cycle_time + "d", key: "cycle_time", v: m.cycle_time },
                        { label: "Lead", val: m.lead_time + "d", key: "lead_time", v: m.lead_time },
                        { label: "Bug rate", val: m.bug_rate, key: "bug_rate", v: m.bug_rate },
                        { label: "Deploys", val: m.deployment_frequency, key: "deployment_frequency", v: m.deployment_frequency },
                        { label: "PRs", val: m.pr_throughput, key: "pr_throughput", v: m.pr_throughput },
                      ].map(metric => {
                        const st = getStatus(metric.key, metric.v);
                        const sc = statusColors[st];
                        return (
                          <div key={metric.label} style={{ flex: 1, textAlign: "center", padding: "6px 4px", background: sc.bg, borderRadius: 6 }}>
                            <div style={{ fontSize: 11, color: sc.text, opacity: 0.8 }}>{metric.label}</div>
                            <div style={{ fontSize: 14, fontWeight: 500, color: sc.text }}>{metric.val}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div style={{ background: "var(--color-background-secondary)", borderRadius: 10, padding: "14px 18px", border: "0.5px solid var(--color-border-tertiary)" }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 8 }}>Legend</div>
        <div style={{ display: "flex", gap: 16 }}>
          {[["good", "healthy"], ["warn", "watch"], ["bad", "at risk"]].map(([s, l]) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: statusColors[s].bg, border: `1.5px solid ${statusColors[s].border}`, display: "inline-block" }} />
              <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("ic");
  const [selectedDev, setSelectedDev] = useState("DEV-001");
  const [month, setMonth] = useState("2026-04");

  return (
    <div style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", maxWidth: 860, margin: "0 auto", padding: "0 16px 40px" }}>
      <div style={{ padding: "20px 0 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "0.5px solid var(--color-border-tertiary)", marginBottom: 4 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>DevPulse</div>
          <div style={{ fontSize: 22, fontWeight: 500, color: "var(--color-text-primary)" }}>Developer productivity</div>
        </div>
        <div style={{ display: "flex", background: "var(--color-background-secondary)", borderRadius: 8, padding: 3, border: "0.5px solid var(--color-border-tertiary)" }}>
          {[["ic", "Individual"], ["manager", "Manager"]].map(([v, l]) => (
            <button key={v} onClick={() => setView(v)} style={{ padding: "7px 16px", borderRadius: 6, border: "none", background: view === v ? "var(--color-background-primary)" : "transparent", color: view === v ? "var(--color-text-primary)" : "var(--color-text-secondary)", fontSize: 13, fontWeight: view === v ? 500 : 400, cursor: "pointer", boxShadow: view === v ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {view === "ic" && (
        <>
          <div style={{ display: "flex", gap: 8, padding: "16px 0 4px", overflowX: "auto" }}>
            {DEV_LIST.map((dev, i) => (
              <button key={dev.id} onClick={() => setSelectedDev(dev.id)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 20, border: `1px solid ${selectedDev === dev.id ? "#185FA5" : "var(--color-border-tertiary)"}`, background: selectedDev === dev.id ? "#E6F1FB" : "var(--color-background-primary)", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" }}>
                <Avatar initials={dev.initials} size={24} colorIndex={i} />
                <span style={{ fontSize: 13, fontWeight: selectedDev === dev.id ? 500 : 400, color: selectedDev === dev.id ? "#185FA5" : "var(--color-text-primary)", whiteSpace: "nowrap" }}>{dev.name}</span>
              </button>
            ))}
          </div>
          <ICView devId={selectedDev} month={month} setMonth={setMonth} />
        </>
      )}

      {view === "manager" && <ManagerView month={month} setMonth={setMonth} />}
    </div>
  );
}
