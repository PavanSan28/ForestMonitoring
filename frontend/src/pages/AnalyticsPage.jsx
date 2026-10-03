import React, { useState } from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import StatCard from '../components/StatCard';
import { Calendar, Filter, Activity, AlertTriangle, ShieldCheck } from 'lucide-react';

const AnalyticsPage = () => {
  const { analyticsData } = useForestSystem();
  const [dateRange, setDateRange] = useState('7 Days');

  const filterOptions = ['Today', '7 Days', '30 Days', 'Custom'];

  // Calculate totals from eventsPerDay
  const totals = (analyticsData?.eventsPerDay || []).reduce(
    (acc, curr) => {
      acc.normal += curr.normal || 0;
      acc.suspicious += curr.suspicious || 0;
      return acc;
    },
    { normal: 0, suspicious: 0 }
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-forest-900">Forest Surveillance Analytics</h1>
        
        <div className="flex bg-white border border-slate-200 rounded-lg p-1 shadow-sm overflow-x-auto max-w-full">
          {filterOptions.map((option) => (
            <button
              key={option}
              onClick={() => setDateRange(option)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                dateRange === option
                  ? 'bg-forest-100 text-forest-800'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          title="Total Normal Events"
          value={totals.normal}
          icon={ShieldCheck}
          statusType="success"
          statusText="Routine activity"
        />
        <StatCard
          title="Total Suspicious Events"
          value={totals.suspicious}
          icon={AlertTriangle}
          statusType="danger"
          statusText="Requires attention"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Events Per Day */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <h2 className="text-lg font-bold text-forest-900 mb-4">Events Per Day</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.eventsPerDay || []} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="normal" name="Normal" fill="#16a34a" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="suspicious" name="Suspicious" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Events Per Month */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <h2 className="text-lg font-bold text-forest-900 mb-4">Events Per Month</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.eventsPerMonth || []} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="total" name="Total Events" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="suspicious" name="Suspicious" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Events by Forest Zone */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <h2 className="text-lg font-bold text-forest-900 mb-4">Events by Forest Zone</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.eventsByZone || []} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="zone" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="normal" name="Normal" fill="#16a34a" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="suspicious" name="Suspicious" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Activity Comparison */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
          <h2 className="text-lg font-bold text-forest-900 mb-4">Device Activity Comparison</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.deviceActivityComparison || []} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="device" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="uptime" name="Uptime (%)" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="alertsTriggered" name="Alerts Triggered" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
