import React from 'react';

export default function App() {
  const student = {
    name: "Sanskriti Gupta",
    regNo: "2500032605",
    department: "Computer Science & Engineering",
  };

  const subjects = [
    { name: "Mathematics for AI", attendance: 87 },
    { name: "Language Skills", attendance: 82 },
    { name: "DSA", attendance: 80},
    { name: "DDCA", attendance: 70 },
    { name: "FEDFUI", attendance: 78 },
  ];

  const getAttendanceColor = (percentage) => {
    if (percentage >= 75) return "bg-emerald-50 text-emerald-800 border-emerald-200";
    if (percentage >= 60) return "bg-amber-50 text-amber-800 border-amber-200";
    return "bg-rose-50 text-rose-800 border-rose-200";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-stone-50 p-6">
      
      <header className="mb-12 border-b border-stone-200 pb-4 flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-light tracking-tight text-stone-800">
            {student.name}
          </h1>
          <p className="text-sm text-stone-500 font-mono">Reg: {student.regNo}</p>
        </div>
        <div className="text-center md:text-right">
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-stone-600 bg-stone-100 rounded-full">
            {student.department}
          </span>
        </div>
      </header>

      <h2 className="text-xl font-medium text-stone-500 uppercase tracking-wider mb-6 text-center md:text-left">
        Attendance Overview
      </h2>

      
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className={`rounded-xl border p-5 transition-all duration-200 hover:shadow-md ${getAttendanceColor(
              subject.attendance
            )}`}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-base font-medium text-stone-700 pr-2">
                {subject.name}
              </h3>
              <span className="text-3xl font-light tabular-nums">
                {subject.attendance}%
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  subject.attendance >= 75
                    ? "bg-emerald-500"
                    : subject.attendance >= 60
                    ? "bg-amber-500"
                    : "bg-rose-500"
                }`}
              ></span>
              <p className="text-xs text-stone-500">
                {subject.attendance >= 75
                  ? "Excellent"
                  : subject.attendance >= 60
                  ? "Needs Improvement"
                  : "At Risk"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}