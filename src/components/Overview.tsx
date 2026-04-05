import { useState, useEffect, type ReactNode } from 'react';
import { 
  Car, 
  Clock, 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp,
  Activity
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockChartData = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i}:00`,
  volume: Math.floor(Math.random() * 500) + 200 + (i > 7 && i < 10 ? 800 : 0) + (i > 16 && i < 19 ? 900 : 0),
  predicted: Math.floor(Math.random() * 500) + 200 + (i > 7 && i < 10 ? 800 : 0) + (i > 16 && i < 19 ? 900 : 0)
}));

export default function Overview() {
  const [activeSensors, setActiveSensors] = useState(142);
  const [avgSpeed, setAvgSpeed] = useState(34);
  const [congestionLevel, setCongestionLevel] = useState(42);

  useEffect(() => {
    const interval = setInterval(() => {
      setAvgSpeed(prev => prev + (Math.random() > 0.5 ? 1 : -1));
      setCongestionLevel(prev => Math.max(10, Math.min(90, prev + (Math.random() > 0.5 ? 2 : -2))));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">System Overview</h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Activity className="w-4 h-4" />
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard 
          title="Active Sensors" 
          value={`${activeSensors}/150`} 
          icon={<Car className="w-5 h-5 text-blue-500" />}
          trend="+2 online"
          trendUp={true}
        />
        <KpiCard 
          title="Average Speed" 
          value={`${avgSpeed} mph`} 
          icon={<Clock className="w-5 h-5 text-emerald-500" />}
          trend="-2% vs yesterday"
          trendUp={false}
        />
        <KpiCard 
          title="Congestion Index" 
          value={`${congestionLevel}%`} 
          icon={<AlertTriangle className={`w-5 h-5 ${congestionLevel > 70 ? 'text-red-500' : 'text-amber-500'}`} />}
          trend="+5% vs average"
          trendUp={false}
        />
        <KpiCard 
          title="Optimization Efficiency" 
          value="94.2%" 
          icon={<TrendingUp className="w-5 h-5 text-indigo-500" />}
          trend="+1.2% this week"
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900">Traffic Volume vs Prediction</h2>
            <select className="text-sm border-slate-200 rounded-md bg-slate-50 px-3 py-1.5 outline-none focus:ring-2 focus:ring-blue-500">
              <option>Today</option>
              <option>Yesterday</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="volume" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorVolume)" name="Actual Volume" />
                <Area type="monotone" dataKey="predicted" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" name="ML Prediction" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ML Insights */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">ML Insights & Actions</h2>
          
          <div className="space-y-4">
            <InsightItem 
              type="warning"
              title="Emergency Preemption"
              desc="Ambulance AMB-104 en route to Downtown."
              action="Clearing 5 intersections"
            />
            <InsightItem 
              type="info"
              title="Pattern Anomaly"
              desc="Unusual volume near Stadium. Event detected."
              action="Activating Event Protocol B"
            />
            <InsightItem 
              type="success"
              title="Optimization Success"
              desc="North Corridor flow improved by 18%."
              action="Model weights updated"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon, trend, trendUp }: { title: string, value: string, icon: ReactNode, trend: string, trendUp: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-slate-500">{title}</span>
        <div className="p-2 bg-slate-50 rounded-lg">
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold text-slate-900 mb-2">{value}</div>
      <div className={`flex items-center text-xs font-medium ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
        {trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
        {trend}
      </div>
    </div>
  );
}

function InsightItem({ type, title, desc, action }: { type: 'warning' | 'info' | 'success', title: string, desc: string, action: string }) {
  const colors = {
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
    info: 'border-blue-200 bg-blue-50 text-blue-800',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800'
  };

  const dotColors = {
    warning: 'bg-amber-500',
    info: 'bg-blue-500',
    success: 'bg-emerald-500'
  };

  return (
    <div className={`p-4 rounded-lg border ${colors[type]}`}>
      <div className="flex items-center gap-2 mb-1">
        <div className={`w-2 h-2 rounded-full ${dotColors[type]}`}></div>
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <p className="text-xs opacity-80 mb-3">{desc}</p>
      <div className="text-xs font-medium bg-white/50 inline-block px-2 py-1 rounded">
        Action: {action}
      </div>
    </div>
  );
}
