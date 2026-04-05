import { Ambulance, Clock, Activity, AlertTriangle, CheckCircle2, Navigation } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ReactNode } from 'react';

const responseData = [
  { time: '00:00', actual: 8.2, target: 8.0 },
  { time: '04:00', actual: 7.5, target: 8.0 },
  { time: '08:00', actual: 9.1, target: 8.0 },
  { time: '12:00', actual: 8.8, target: 8.0 },
  { time: '16:00', actual: 9.5, target: 8.0 },
  { time: '20:00', actual: 8.4, target: 8.0 },
  { time: '24:00', actual: 7.8, target: 8.0 },
];

const activeDispatches = [
  { id: 'AMB-104', status: 'En Route', destination: 'City Hospital', eta: '4 mins', priority: 'High', preemption: 'Active' },
  { id: 'AMB-209', status: 'Returning', destination: 'Station 3', eta: '12 mins', priority: 'Low', preemption: 'Inactive' },
  { id: 'AMB-112', status: 'On Scene', destination: 'Downtown 5th Ave', eta: '-', priority: 'Critical', preemption: 'Standby' },
];

export default function EmergencyManager() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Emergency Vehicle Management</h1>
          <p className="text-sm text-slate-500">Real-time ambulance tracking and traffic preemption</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm">
          <AlertTriangle className="w-4 h-4" />
          Manual Override
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Active Units" value="3" icon={<Ambulance className="w-5 h-5 text-red-500" />} />
        <StatCard title="Avg Response Time" value="8.4m" icon={<Clock className="w-5 h-5 text-blue-500" />} />
        <StatCard title="Preemptions Today" value="142" icon={<Activity className="w-5 h-5 text-emerald-500" />} />
        <StatCard title="Time Saved" value="4.2h" icon={<CheckCircle2 className="w-5 h-5 text-indigo-500" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Dispatches */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Active Dispatches</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Unit ID</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Destination</th>
                  <th className="px-4 py-3">ETA</th>
                  <th className="px-4 py-3 rounded-tr-lg">Preemption</th>
                </tr>
              </thead>
              <tbody>
                {activeDispatches.map((dispatch) => (
                  <tr key={dispatch.id} className="border-b border-slate-100 last:border-0">
                    <td className="px-4 py-3 font-medium text-slate-900">{dispatch.id}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        dispatch.status === 'En Route' ? 'bg-blue-50 text-blue-700' :
                        dispatch.status === 'On Scene' ? 'bg-amber-50 text-amber-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {dispatch.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 ${
                        dispatch.priority === 'Critical' ? 'text-red-600 font-semibold' :
                        dispatch.priority === 'High' ? 'text-amber-600 font-medium' :
                        'text-slate-600'
                      }`}>
                        {dispatch.priority === 'Critical' && <AlertTriangle className="w-3 h-3" />}
                        {dispatch.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{dispatch.destination}</td>
                    <td className="px-4 py-3 font-medium">{dispatch.eta}</td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 text-xs font-medium ${
                        dispatch.preemption === 'Active' ? 'text-emerald-600' : 'text-slate-500'
                      }`}>
                        {dispatch.preemption === 'Active' && <Navigation className="w-3 h-3" />}
                        {dispatch.preemption}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Response Time Chart */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Response Time Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={responseData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="actual" name="Actual (mins)" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="target" name="Target (8 mins)" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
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
