import React from 'react';
import { useForestSystem } from '../hooks/useForestSystem';
import StatCard from '../components/StatCard';
import { exportToCsv } from '../utils/formatters';
import { 
  FileSpreadsheet, FileDown, Download, Radio, AlertTriangle, 
  CheckCircle, Activity, WifiOff, Map, AlertOctagon 
} from 'lucide-react';

const ReportsPage = () => {
  const { stats, alerts, events, zones } = useForestSystem();
  
  const suspiciousCount = events.filter(e => e.confidence >= 75).length;
  const resolvedAlerts = alerts.filter(a => a.status === 'Resolved').length;
  const offlineDevices = (stats.totalDevices || 0) - (stats.onlineDevices || 0);

  const handleExportSummary = () => {
    const summaryData = [
      { Metric: 'Total Devices', Value: stats.totalDevices },
      { Metric: 'Active Devices', Value: stats.onlineDevices },
      { Metric: 'Total Alerts', Value: alerts.length },
      { Metric: 'Suspicious Events', Value: suspiciousCount },
      { Metric: 'Resolved Alerts', Value: resolvedAlerts },
      { Metric: 'Forest Zones', Value: stats.totalZones }
    ];
    exportToCsv('forest_summary_report.csv', summaryData);
  };

  const handleDownloadPdf = () => {
    alert('PDF generation would require a library like jsPDF - placeholder for production');
  };

  const handleExportRaw = () => {
    const rawData = events.map(e => ({
      ID: e.id,
      Timestamp: e.timestamp,
      DeviceID: e.deviceId,
      Type: e.type,
      Vibration: e.readings?.vibration || 0,
      Audio: e.readings?.audio || 0,
      Confidence: e.confidence || 0,
      Status: e.status
    }));
    exportToCsv('forest_raw_data.csv', rawData);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-forest-900">Forest Surveillance Reports</h1>
        <p className="text-slate-500 mt-1">System statistics and data export tools</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        <StatCard 
          title="Monitored Devices" 
          value={stats.totalDevices} 
          icon={<Radio />} 
        />
        <StatCard 
          title="Total Alerts" 
          value={alerts.length} 
          icon={<AlertTriangle />} 
        />
        <StatCard 
          title="Suspicious Events" 
          value={suspiciousCount} 
          icon={<AlertOctagon />} 
        />
        <StatCard 
          title="Resolved Alerts" 
          value={resolvedAlerts} 
          icon={<CheckCircle />} 
        />
        <StatCard 
          title="Active Devices" 
          value={stats.onlineDevices} 
          icon={<Activity />} 
        />
        <StatCard 
          title="Offline Devices" 
          value={offlineDevices} 
          icon={<WifiOff />} 
        />
        <StatCard 
          title="Forest Zones" 
          value={stats.totalZones} 
          icon={<Map />} 
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-forest-900 mb-4">Report Generation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-forest-400 transition-colors bg-slate-50">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <FileSpreadsheet className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Generate Summary Report</h3>
            <p className="text-sm text-slate-500 mb-6">Aggregate metrics and overall system health statistics in CSV format.</p>
            <button 
              onClick={handleExportSummary}
              className="mt-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors w-full"
            >
              Export Summary
            </button>
          </div>

          <div className="border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-forest-400 transition-colors bg-slate-50">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
              <FileDown className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Download PDF Report</h3>
            <p className="text-sm text-slate-500 mb-6">Comprehensive printable report with charts and executive summaries.</p>
            <button 
              onClick={handleDownloadPdf}
              className="mt-auto bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors w-full"
            >
              Download PDF
            </button>
          </div>

          <div className="border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-forest-400 transition-colors bg-slate-50">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <Download className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-slate-800 mb-2">Export Raw CSV Data</h3>
            <p className="text-sm text-slate-500 mb-6">Full export of all raw telemetry data and event logs for external analysis.</p>
            <button 
              onClick={handleExportRaw}
              className="mt-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors w-full"
            >
              Export Raw Data
            </button>
          </div>

        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <h2 className="text-lg font-bold text-forest-900">Zone Breakdown Overview</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">Zone Name</th>
                <th className="px-6 py-3 font-medium">Sector</th>
                <th className="px-6 py-3 font-medium">Risk Level</th>
                <th className="px-6 py-3 font-medium">Area (km²)</th>
                <th className="px-6 py-3 font-medium">Ranger in Charge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {zones.map(zone => (
                <tr key={zone.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">{zone.name}</td>
                  <td className="px-6 py-4 text-slate-600">{zone.sectorName}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium
                      ${zone.riskLevel === 'High' ? 'bg-red-100 text-red-700' : 
                        zone.riskLevel === 'Moderate' ? 'bg-amber-100 text-amber-700' : 
                        'bg-green-100 text-green-700'}`}
                    >
                      {zone.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-mono">{zone.areaSqKm}</td>
                  <td className="px-6 py-4 text-slate-600">{zone.rangerInCharge}</td>
                </tr>
              ))}
              {zones.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                    No zones defined
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
