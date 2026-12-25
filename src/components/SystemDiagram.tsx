"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CANVAS, edges, flows, groups, nodes, type NodeKind, type Side, type SysEdge, type SysNode } from "@/data/system";

const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<string, SysNode>;
const { w: CW, h: CH, nodeW: NW, nodeH: NH } = CANVAS;

const normal: Record<Side, [number, number]> = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] };

function anchor(n: SysNode, side: Side, offset = 0): [number, number] {
  if (side === "left") return [n.x, n.y + NH / 2 + offset];
  if (side === "right") return [n.x + NW, n.y + NH / 2 + offset];
  if (side === "top") return [n.x + NW / 2 + offset, n.y];
  return [n.x + NW / 2 + offset, n.y + NH];
}

/** Cubic bezier between two node sides, plus its midpoint for the label. */
function geometry(e: SysEdge) {
  const [x1, y1] = anchor(byId[e.from], e.out, e.outOffset);
  const [x2, y2] = anchor(byId[e.to], e.in, e.inOffset);
  const k = Math.max(36, Math.hypot(x2 - x1, y2 - y1) * 0.4);
  const [ax, ay] = normal[e.out];
  const [bx, by] = normal[e.in];
  const c1: [number, number] = [x1 + ax * k, y1 + ay * k];
  const c2: [number, number] = [x2 + bx * k, y2 + by * k];
  const mid = (a: number, b: number, c: number, d: number) => 0.125 * a + 0.375 * b + 0.375 * c + 0.125 * d;
  return {
    d: `M${x1} ${y1}C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${x2} ${y2}`,
    mx: mid(x1, c1[0], c2[0], x2),
    my: mid(y1, c1[1], c2[1], y2),
  };
}

const kindStyle: Record<NodeKind, { bg: string; label: string }> = {
  person: { bg: "bg-card", label: "People" },
  edge: { bg: "bg-sky", label: "Edge" },
  app: { bg: "bg-sky", label: "Frontend" },
  api: { bg: "bg-peach", label: "API" },
  db: { bg: "bg-peach", label: "Database" },
  storage: { bg: "bg-peach", label: "Storage" },
  cms: { bg: "bg-card", label: "CMS" },
  analytics: { bg: "bg-card", label: "Analytics" },
};

const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const kindIcon: Record<NodeKind, ReactNode> = {
  person: (
    <svg viewBox="0 0 24 24" {...s}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </svg>
  ),
  edge: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M4 12h6l4-6h6M14 18h6M10 12l4 6" />
    </svg>
  ),
  app: (
    <svg viewBox="0 0 24 24" {...s}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" {...s} strokeWidth={2.6}>
      <path d="M7 4h3l8 16M12 11l-5 9" />
    </svg>
  ),
  db: (
    <svg viewBox="0 0 24 24" {...s}>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3" />
    </svg>
  ),
  storage: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M4 7h16l-2 13H6Z" />
      <ellipse cx="12" cy="7" rx="8" ry="2.5" />
    </svg>
  ),
  cms: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M4 20h4L19 9l-4-4L4 16Z" />
      <path d="m13 7 4 4" />
    </svg>
  ),
  analytics: (
    <svg viewBox="0 0 24 24" {...s}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  ),
};

/** Phone version: the selected flow as a vertical chain of boxes and arrows. */
function FlowChain({ edgeIds, selected, onSelect }: { edgeIds: string[]; selected: string; onSelect: (id: string) => void }) {
  const items: ReactNode[] = [];
  const shown = new Set<string>();
  let last = "";
  const box = (id: string) => {
    const n = byId[id];
    shown.add(id);
    last = id;
    return (
      <button
        key={`n-${id}`}
        type="button"
        onClick={() => onSelect(id)}
        aria-pressed={id === selected}
        className={`flex w-full items-center gap-3 rounded-2xl border-2 border-ink p-3 text-left ${kindStyle[n.kind].bg} ${
          id === selected ? "shadow-[4px_4px_0_var(--cobalt)]" : "shadow-[3px_3px_0_var(--ink)]"
        }`}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-xl border-2 border-ink bg-paper [&_svg]:size-5">{kindIcon[n.kind]}</span>
        <span>
          <span className="block font-extrabold">{n.title}</span>
          <span className="block text-[13px] text-ink/70">{n.sub}</span>
        </span>
      </button>
    );
  };
  edgeIds.forEach((eid, i) => {
    const e = edges.find((x) => x.id === eid)!;
    // A box that starts a new branch gets a gap, so it doesn't read as linked to the box above it.
    if (!shown.has(e.from)) {
      if (i > 0) items.push(<div key={`g-${eid}`} className="h-4" aria-hidden />);
      items.push(box(e.from));
    }
    const branch = e.from !== last;
    const into = shown.has(e.to);
    items.push(
      <div key={`c-${eid}`} className="flex items-center gap-3 py-1 pl-6" aria-hidden>
        {into ? (
          <span className="w-4 text-center font-mono text-base font-bold text-cobalt">↳</span>
        ) : (
          <svg viewBox="0 0 16 40" className="h-10 w-4 text-cobalt">
            <path d="M8 0v32" stroke="currentColor" strokeWidth="3" strokeDasharray="5 4" />
            <path d="M2 28l6 10 6-10Z" fill="currentColor" />
          </svg>
        )}
        <span className="font-mono text-xs font-bold text-cobalt">
          {[branch ? `from ${byId[e.from].title}` : "", e.label, into ? `into ${byId[e.to].title}` : ""].filter(Boolean).join(" · ")}
        </span>
      </div>,
    );
    if (!into) items.push(box(e.to));
  });
  return <div className="dots brut mt-6 rounded-[24px] bg-card p-4 md:hidden">{items}</div>;
}

export function SystemDiagram() {
  const [flowId, setFlowId] = useState(flows[0].id);
  const flow = flows.find((f) => f.id === flowId) ?? flows[0];
  const [selected, setSelected] = useState(flow.steps[0].node);
  const [motion, setMotion] = useState(true);
  const [scale, setScale] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);

  // Scale the fixed 1200px canvas to the available width, but never below a readable size.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, Math.max(0.62, entry.contentRect.width / CW))));
    ro.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotion(!mq.matches);
    return () => ro.disconnect();
  }, []);

  const geo = useMemo(() => Object.fromEntries(edges.map((e) => [e.id, geometry(e)])), []);
  const active = new Set(flow.edges);
  const flowNodes = new Set(flow.edges.flatMap((id) => {
    const e = edges.find((x) => x.id === id)!;
    return [e.from, e.to];
  }));
  const node = byId[selected];

  function pickFlow(id: string) {
    const f = flows.find((x) => x.id === id)!;
    setFlowId(id);
    setSelected(f.steps[0].node);
  }

  return (
    <div>
      {/* Flow tabs */}
      <div role="tablist" aria-label="Pick a flow to trace" className="flex flex-wrap gap-3">
        {flows.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={f.id === flowId}
            onClick={() => pickFlow(f.id)}
            className={`brut-sm press min-h-11 rounded-full px-5 text-[15px] font-extrabold ${
              f.id === flowId ? "bg-cobalt text-on-cobalt" : "bg-card"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Canvas */}
      <FlowChain edgeIds={flow.edges} selected={selected} onSelect={setSelected} />

      <div className="brut mt-6 hidden overflow-hidden rounded-[24px] bg-card md:block">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b-2 border-ink bg-peach px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-3 rounded-full border-2 border-ink bg-card" />
            <span className="size-3 rounded-full border-2 border-ink bg-card" />
            <span className="size-3 rounded-full border-2 border-ink bg-card" />
          </span>
          <span className="rounded-md border-2 border-ink bg-card px-2 font-mono text-xs font-bold">profiletap-architecture</span>
          <span className="ml-auto text-sm font-semibold">{flow.summary}</span>
        </div>
        <div ref={wrap} className="dots overflow-x-auto">
          <div style={{ width: CW * scale, height: CH * scale }} className="relative">
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{ width: CW, height: CH, transform: `scale(${scale})` }}
            >
              {/* Groups */}
              {groups.map((g) => (
                <div
                  key={g.label}
                  className="absolute rounded-[18px] border-2 border-dashed border-ink/35"
                  style={{ left: g.x, top: g.y, width: g.w, height: g.h }}
                >
                  <span className="absolute -top-3 left-4 rounded-full bg-paper px-2 font-mono text-[11px] font-bold text-muted">
                    {g.label}
                  </span>
                </div>
              ))}

              {/* Edges */}
              <svg className="absolute inset-0" width={CW} height={CH} aria-hidden>
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 10 5 0 10Z" fill="var(--ink)" />
                  </marker>
                  <marker id="arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 10 5 0 10Z" fill="var(--cobalt)" />
                  </marker>
                </defs>
                {edges.map((e) => {
                  const on = active.has(e.id);
                  return (
                    <g key={e.id} opacity={on ? 1 : 0.28}>
                      <path
                        d={geo[e.id].d}
                        fill="none"
                        stroke={on ? "var(--cobalt)" : "var(--ink)"}
                        strokeWidth={on ? 3 : 2}
                        strokeDasharray={on ? "8 6" : "4 6"}
                        markerEnd={`url(#${on ? "arrow-on" : "arrow"})`}
                        className={on && motion ? "flow-dash" : ""}
                      />
                      {on && motion && (
                        <circle r="5.5" fill="var(--cobalt)" stroke="var(--ink)" strokeWidth="2">
                          <animateMotion dur="2.2s" repeatCount="indefinite" path={geo[e.id].d} />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Edge labels */}
              {edges.map((e) =>
                active.has(e.id) && e.label ? (
                  <span
                    key={`${e.id}-l`}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cobalt bg-card px-2 py-0.5 font-mono text-[11px] font-bold whitespace-nowrap text-cobalt"
                    style={{ left: geo[e.id].mx, top: geo[e.id].my }}
                  >
                    {e.label}
                  </span>
                ) : null,
              )}

              {/* Nodes */}
              {nodes.map((n) => {
                const inFlow = flowNodes.has(n.id);
                const isSel = n.id === selected;
                const k = kindStyle[n.kind];
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelected(n.id)}
                    aria-pressed={isSel}
                    className={`absolute flex items-center gap-2.5 rounded-2xl border-2 border-ink px-3 text-left transition-[opacity,transform,box-shadow] ${k.bg} ${
                      isSel ? "z-10 shadow-[5px_5px_0_var(--cobalt)] -translate-y-0.5" : "shadow-[3px_3px_0_var(--ink)] hover:-translate-y-0.5"
                    } ${inFlow || isSel ? "opacity-100" : "opacity-45 hover:opacity-100"}`}
                    style={{ left: n.x, top: n.y, width: NW, height: NH }}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border-2 border-ink bg-paper [&_svg]:size-5">
                      {kindIcon[n.kind]}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14.5px] leading-tight font-extrabold">{n.title}</span>
                      <span className="line-clamp-2 block text-[11.5px] leading-[1.3] text-ink/70">{n.sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <p className="border-t-2 border-ink px-4 py-2 text-[13px] text-muted">
          Simplified view of ProfileTap, built from what I worked on. Click any box to see how I used it.
        </p>
      </div>

      {/* Explainer: steps + selected node */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="brut rounded-[24px] bg-card p-6 sm:p-7">
          <h3 className="font-display text-lg font-extrabold">{flow.label}, step by step</h3>
          <ol className="mt-4 grid gap-2">
            {flow.steps.map((st, i) => (
              <li key={`${st.node}-${i}`}>
                <button
                  type="button"
                  onClick={() => setSelected(st.node)}
                  className={`flex w-full items-start gap-3 rounded-xl p-2 text-left hover:bg-sky/60 ${st.node === selected ? "bg-sky/60" : ""}`}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-cobalt text-[13px] font-extrabold text-on-cobalt">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{st.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="brut rounded-[24px] bg-peach p-6 sm:p-7" aria-live="polite">
          <p className="text-sm font-bold">How I used it · {kindStyle[node.kind].label}</p>
          <h3 className="mt-1 font-display text-2xl font-extrabold">{node.title}</h3>
          <p className="mt-3 text-[16.5px]">{node.how}</p>
        </div>
      </div>
    </div>
  );
}
