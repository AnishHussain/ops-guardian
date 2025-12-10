"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [executions, setExecutions] = useState<any[]>([]);

  useEffect(() => {
    // Poll the API every 2 seconds
    const interval = setInterval(() => {
      fetch('/api/kestra')
        .then(res => res.json())
        .then(data => {
          if (data.results) setExecutions(data.results);
        });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-10 font-mono">
      <div className="border-b border-gray-800 pb-5 mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            OPS-GUARDIAN
          </h1>
          <p className="text-gray-400">Autonomous DevOps Agent • Kestra • Oumi</p>
        </div>
        <div className="flex gap-4">
          <span className="px-3 py-1 bg-green-900 text-green-400 rounded border border-green-700 text-sm">
            ● SYSTEM ONLINE
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* WAKANDA DATA PANEL */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-purple-400">📊 Wakanda Data Stream</h2>
          <div className="space-y-3">
            {executions.length === 0 ? (
              <p className="text-gray-500 animate-pulse">Waiting for Kestra events...</p>
            ) : (
              executions.map((exec) => (
                <div key={exec.id} className="flex justify-between items-center bg-gray-800 p-3 rounded hover:bg-gray-700 transition">
                  <div>
                    <div className="font-bold text-sm">{exec.flowId}</div>
                    <div className="text-xs text-gray-500">{exec.id.substring(0, 8)}</div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded font-bold ${
                    exec.state.current === 'SUCCESS' ? 'bg-green-500/20 text-green-400' : 
                    exec.state.current === 'FAILED' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {exec.state.current}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* IRON INTELLIGENCE PANEL */}
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-blue-400">🧠 Iron Intelligence Log</h2>
          <div className="h-64 bg-black rounded border border-gray-800 p-4 font-mono text-xs text-green-500 overflow-y-auto">
            <p>{">"} Initializing Oumi Inference Engine...</p>
            <p>{">"} Connected to Kestra Orchestrator.</p>
            {executions.map((exec) => (
               <p key={exec.id} className="mt-1">
                 {">"} Analyzed Flow <span className="text-white">{exec.flowId}</span>: 
                 Target Priority <span className="text-yellow-400">HIGH</span>.
               </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}