"use client";

import React, { useMemo, useState } from "react";

// Types
interface ProcessInput {
  pid: string;
  arrival: number;
  burst: number;
}

interface ProcessResult extends ProcessInput {
  start: number;
  completion: number;
  waiting: number;
  turnaround: number;
}

// FCFS simulation
function simulateFCFS(processes: ProcessInput[]): ProcessResult[] {
  // Stable sort by arrival time, maintain original order for ties
  const sorted = processes
    .map((p, i) => ({ ...p, _idx: i }))
    .sort((a, b) => (a.arrival === b.arrival ? a._idx - b._idx : a.arrival - b.arrival));

  let currentTime = 0;
  const result: ProcessResult[] = [];

  for (const p of sorted) {
    const start = Math.max(currentTime, p.arrival);
    const completion = start + p.burst;
    const turnaround = completion - p.arrival;
    const waiting = turnaround - p.burst;

    result.push({ pid: p.pid, arrival: p.arrival, burst: p.burst, start, completion, waiting, turnaround });
    currentTime = completion;
  }

  // Return results in execution order (already FCFS order)
  return result;
}

export default function FCFSPage() {
  const [rows, setRows] = useState<ProcessInput[]>([
    { pid: "P1", arrival: 0, burst: 24 },
    { pid: "P2", arrival: 1, burst: 3 },
    { pid: "P3", arrival: 2, burst: 3 },
  ]);

  const [pid, setPid] = useState("");
  const [arrival, setArrival] = useState<number | "">("");
  const [burst, setBurst] = useState<number | "">("");

  const results = useMemo(() => simulateFCFS(rows), [rows]);
  const totalBurst = useMemo(() => rows.reduce((s, r) => s + r.burst, 0), [rows]);

  const avgWaiting = useMemo(
    () => (results.length ? results.reduce((s, r) => s + r.waiting, 0) / results.length : 0),
    [results]
  );
  const avgTurnaround = useMemo(
    () => (results.length ? results.reduce((s, r) => s + r.turnaround, 0) / results.length : 0),
    [results]
  );
  const makespan = useMemo(() => (results.length ? results[results.length - 1].completion - Math.min(...results.map(r => r.arrival)) : 0), [results]);

  function addRow() {
    if (!pid || arrival === "" || burst === "") return;
    setRows(prev => [...prev, { pid: pid.trim(), arrival: Number(arrival), burst: Number(burst) }]);
    setPid("");
    setArrival("");
    setBurst("");
  }

  function removeRow(index: number) {
    setRows(prev => prev.filter((_, i) => i !== index));
  }

  function resetRows() {
    setRows([]);
  }

  function loadExample() {
    setRows([
      { pid: "P1", arrival: 0, burst: 24 },
      { pid: "P2", arrival: 1, burst: 3 },
      { pid: "P3", arrival: 2, burst: 3 },
    ]);
  }

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-gray-200 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-yellow-400">First Come First Serve (FCFS) Scheduler</h1>
        <p className="mt-2 text-gray-400">Non-preemptive, queue-based CPU scheduling. Processes execute in order of arrival.</p>

        {/* Input form */}
        <section className="mt-8 p-6 rounded-xl border border-gray-800 bg-[#151515]">
          <h2 className="text-xl font-semibold mb-4">Add Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <input
              value={pid}
              onChange={e => setPid(e.target.value)}
              placeholder="PID (e.g., P4)"
              className="bg-[#1e1e1e] border border-gray-700 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input
              type="number"
              value={arrival}
              onChange={e => setArrival(e.target.value === "" ? "" : Number(e.target.value))}
              placeholder="Arrival Time"
              className="bg-[#1e1e1e] border border-gray-700 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <input
              type="number"
              value={burst}
              onChange={e => setBurst(e.target.value === "" ? "" : Number(e.target.value))}
              placeholder="Burst Time"
              className="bg-[#1e1e1e] border border-gray-700 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button
              onClick={addRow}
              className="md:col-span-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md px-4 py-2 font-medium"
            >
              Add Process
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={resetRows} className="px-3 py-2 rounded-md border border-gray-700 hover:bg-gray-800">Clear All</button>
            <button onClick={loadExample} className="px-3 py-2 rounded-md border border-gray-700 hover:bg-gray-800">Load Example</button>
          </div>
        </section>

        {/* Current processes */}
        <section className="mt-6 p-6 rounded-xl border border-gray-800 bg-[#151515]">
          <h2 className="text-xl font-semibold mb-4">Processes</h2>
          {rows.length === 0 ? (
            <p className="text-gray-400">No processes added.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#1e1e1e] text-gray-300">
                    <th className="text-left py-2 px-3">PID</th>
                    <th className="text-left py-2 px-3">Arrival</th>
                    <th className="text-left py-2 px-3">Burst</th>
                    <th className="py-2 px-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={`${r.pid}-${i}`} className="border-t border-gray-800">
                      <td className="py-2 px-3">{r.pid}</td>
                      <td className="py-2 px-3">{r.arrival}</td>
                      <td className="py-2 px-3">{r.burst}</td>
                      <td className="py-2 px-3 text-right">
                        <button onClick={() => removeRow(i)} className="text-red-400 hover:text-red-300">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Results */}
        <section className="mt-6 p-6 rounded-xl border border-gray-800 bg-[#151515]">
          <h2 className="text-xl font-semibold mb-4">Schedule (Auto-computed)</h2>

          {results.length > 0 && (
            <>
              {/* Gantt chart */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Gantt Chart</h3>
                <div className="relative w-full bg-[#1e1e1e] border border-gray-800 rounded-md overflow-hidden">
                  <div className="flex">
                    {results.map((r, idx) => {
                      const widthPct = totalBurst === 0 ? 0 : (r.burst / totalBurst) * 100;
                      return (
                        <div
                          key={idx}
                          className="h-14 flex items-center justify-center text-xs font-semibold border-r border-gray-800"
                          style={{ width: `${widthPct}%`, backgroundColor: ganttColor(idx) }}
                          title={`${r.pid}: ${r.start} - ${r.completion}`}
                        >
                          {r.pid}
                        </div>
                      );
                    })}
                  </div>
                  {/* time markers */}
                  <div className="absolute bottom-0 left-0 right-0 flex text-[10px] text-gray-400">
                    {results.map((r, idx) => (
                      <div key={idx} style={{ width: `${(r.burst / (totalBurst || 1)) * 100}%` }} className="relative">
                        <span className="absolute -bottom-5 left-1">{idx === 0 ? r.start : ""}</span>
                        <span className="absolute -bottom-5 right-1">{r.completion}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detailed table */}
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1e1e1e] text-gray-300">
                      <th className="text-left py-2 px-3">PID</th>
                      <th className="text-left py-2 px-3">Arrival</th>
                      <th className="text-left py-2 px-3">Burst</th>
                      <th className="text-left py-2 px-3">Start</th>
                      <th className="text-left py-2 px-3">Completion</th>
                      <th className="text-left py-2 px-3">Waiting</th>
                      <th className="text-left py-2 px-3">Turnaround</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r, i) => (
                      <tr key={i} className="border-t border-gray-800">
                        <td className="py-2 px-3">{r.pid}</td>
                        <td className="py-2 px-3">{r.arrival}</td>
                        <td className="py-2 px-3">{r.burst}</td>
                        <td className="py-2 px-3">{r.start}</td>
                        <td className="py-2 px-3">{r.completion}</td>
                        <td className="py-2 px-3">{r.waiting}</td>
                        <td className="py-2 px-3">{r.turnaround}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Aggregates */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <MetricCard label="Average Waiting Time" value={avgWaiting.toFixed(2)} />
                <MetricCard label="Average Turnaround Time" value={avgTurnaround.toFixed(2)} />
                <MetricCard label="Makespan" value={makespan.toFixed(0)} />
              </div>
            </>
          )}
        </section>

        {/* Notes */}
        <section className="mt-6 p-6 rounded-xl border border-gray-800 bg-[#111111]">
          <h2 className="text-xl font-semibold mb-3">Notes</h2>
          <ul className="list-disc pl-5 text-gray-400 space-y-1 text-sm">
            <li>FCFS is non-preemptive: once a process starts, it runs to completion.</li>
            <li>When the CPU is idle and the next process has not arrived, the scheduler waits until arrival.</li>
            <li>Stable ordering is used for identical arrival times.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-lg border border-gray-800 bg-[#1a1a1a]">
      <div className="text-sm text-gray-400">{label}</div>
      <div className="text-2xl font-bold text-yellow-400">{value}</div>
    </div>
  );
}

function ganttColor(i: number) {
  const palette = [
    "#F59E0B", // amber-500
    "#10B981", // emerald-500
    "#3B82F6", // blue-500
    "#EC4899", // pink-500
    "#8B5CF6", // violet-500
    "#22D3EE", // cyan-400
    "#F97316", // orange-500
    "#84CC16", // lime-500
  ];
  return palette[i % palette.length];
}
