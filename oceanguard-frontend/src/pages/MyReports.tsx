import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";

type Report = { id: string; userId: string; title: string; description?: string; date: string };

const REPORT_KEY = "oceanguard_reports";

export default function MyReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(REPORT_KEY);
    const all: Report[] = raw ? JSON.parse(raw) : [];
    if (user) {
      setReports(all.filter((r) => r.userId === user.id));
    } else setReports([]);
  }, [user]);

  const addSample = () => {
    if (!user) return;
    const newReport: Report = {
      id: "r_" + Date.now(),
      userId: user.id,
      title: "Sample hazard at beach",
      description: "Sample saved for demo",
      date: new Date().toISOString(),
    };
    const raw = localStorage.getItem(REPORT_KEY);
    const all: Report[] = raw ? JSON.parse(raw) : [];
    all.unshift(newReport);
    localStorage.setItem(REPORT_KEY, JSON.stringify(all));
    setReports([newReport, ...reports]);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">My Reports</h1>
      <div className="mt-4">
        <button onClick={addSample} className="px-4 py-2 bg-green-600 text-white rounded">Create sample report</button>
      </div>

      <div className="mt-6 space-y-4">
        {reports.length === 0 ? (
          <p>No reports yet. Create one or click the sample button.</p>
        ) : (
          reports.map((r) => (
            <div key={r.id} className="p-4 border rounded">
              <div className="font-semibold">{r.title}</div>
              <div className="text-sm text-gray-600">{new Date(r.date).toLocaleString()}</div>
              <p className="mt-2">{r.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
