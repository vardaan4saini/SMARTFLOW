import { ShieldAlert, Camera, DollarSign, FileText, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ReactNode } from 'react';

const violationData = [
  { day: 'Mon', speeding: 45, redLight: 12, illegalTurn: 8 },
  { day: 'Tue', speeding: 52, redLight: 15, illegalTurn: 10 },
  { day: 'Wed', speeding: 38, redLight: 9, illegalTurn: 5 },
  { day: 'Thu', speeding: 65, redLight: 18, illegalTurn: 12 },
  { day: 'Fri', speeding: 70, redLight: 22, illegalTurn: 15 },
  { day: 'Sat', speeding: 85, redLight: 30, illegalTurn: 20 },
  { day: 'Sun', speeding: 60, redLight: 25, illegalTurn: 18 },
];

const recentViolations = [
  { id: 'V-8829', plate: 'XYZ-9921', type: 'Red Light', speed: '-', limit: '-', location: 'Downtown 5th Ave', time: '10:42 AM', fine: '$150', status: 'Auto-Issued' },
  { id: 'V-8830', plate: 'ABC-1234', type: 'Speeding', speed: '58 mph', limit: '35 mph', location: 'North Corridor', time: '10:45 AM', fine: '$250', status: 'Auto-Issued' },
  { id: 'V-8831', plate: 'LMN-4567', type: 'Illegal U-Turn', speed: '-', limit: '-', location: 'Stadium Blvd', time: '11:05 AM', fine: '$100', status: 'Pending Review' },
  { id: 'V-8832', plate: 'DEF-8901', type: 'Speeding', speed: '82 mph', limit: '55 mph', location: 'Highway 101 South', time: '11:12 AM', fine: '$350', status: 'Auto-Issued' },
  { id: 'V-8833', plate: 'GHI-2345', type: 'Red Light', speed: '-', limit: '-', location: 'Intersection C3', time: '11:20 AM', fine: '$150', status: 'Paid' },
];

export default function Enforcement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Automated Enforcement</h1>
          <p className="text-sm text-slate-500">AI camera network for traffic violations and auto-fining</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm">
          <Camera className="w-4 h-4" />
          Camera Network Status
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Active AI Cameras" value="248" icon={<Camera className="w-5 h-5 text-blue-500" />} />
        <StatCard title="Violations Today" value="142" icon={<ShieldAlert className="w-5 h-5 text-red-500" />} />
        <StatCard title="Auto-Fines Issued" value="128" icon={<FileText className="w-5 h-5 text-emerald-500" />} />
        <StatCard title="Est. Revenue (Today)" value="$24,500" icon={<DollarSign className="w-5 h-5 text-emerald-600" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Violations */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Recent Violations Log</h2>
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Feed
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">ID / Plate</th>
                  <th className="px-4 py-3">Violation</th>
                  <th className="px-4 py-3">Details</th>
                  <th className="px-4 py-3">Location & Time</th>
                  <th className="px-4 py-3">Fine</th>
                  <th className="px-4 py-3 rounded-tr-lg">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentViolations.map((v) => (
                  <tr key={v.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{v.plate}</div>
                      <div className="text-xs text-slate-500">{v.id}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        v.type === 'Speeding' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                        v.type === 'Red Light' ? 'bg-red-50 text-red-700 border border-red-200' :
                        'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {v.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs">
                      {v.type === 'Speeding' ? (
                        <span><strong className="text-red-600">{v.speed}</strong> in {v.limit} zone</span>
                      ) : (
                        <span>Camera Capture</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-900">{v.location}</div>
                      <div className="text-xs text-slate-500">{v.time}</div>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">{v.fine}</td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 text-xs font-medium ${
                        v.status === 'Auto-Issued' ? 'text-blue-600' : 
                        v.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        {v.status === 'Paid' && <CheckCircle2 className="w-3 h-3" />}
                        {v.status === 'Pending Review' && <AlertTriangle className="w-3 h-3" />}
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Violations Chart */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Violations by Type (7 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={violationData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="speeding" name="Speeding" stackId="a" fill="#f97316" radius={[0, 0, 4, 4]} />
                <Bar dataKey="redLight" name="Red Light" stackId="a" fill="#ef4444" />
                <Bar dataKey="illegalTurn" name="Illegal Turn" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
      <div className="p-3 bg-slate-50 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
