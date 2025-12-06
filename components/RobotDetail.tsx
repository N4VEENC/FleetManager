import React, { useEffect, useState } from 'react';
import { Robot, RobotLog, RobotStatus } from '../types';
import { RobotApi } from '../services/api';
import { StatusBadge } from './StatusBadge';
import { Battery, MapPin, Activity, AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react';

interface RobotDetailProps {
  robotId: string;
  onBack: () => void;
}

export const RobotDetail: React.FC<RobotDetailProps> = ({ robotId, onBack }) => {
  const [robot, setRobot] = useState<Robot | null>(null);
  const [logs, setLogs] = useState<RobotLog[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Update form state
  const [newStatus, setNewStatus] = useState<RobotStatus | ''>('');
  const [newBattery, setNewBattery] = useState('');
  const [newLocation, setNewLocation] = useState('');

  const loadData = async () => {
    setLoading(true);
    const [r, l] = await Promise.all([
      RobotApi.getById(robotId),
      RobotApi.getLogs(robotId)
    ]);
    if (r) {
      setRobot(r);
      setNewStatus(r.status);
      setNewBattery(r.batteryLevel.toString());
      setNewLocation(r.location);
    }
    setLogs(l);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [robotId]);

  const handleUpdate = async () => {
    if (!robot) return;
    
    await RobotApi.update(robot.id, {
      status: newStatus as RobotStatus,
      batteryLevel: Number(newBattery),
      location: newLocation
    });

    // Add log for update
    await RobotApi.createLog(
      robot.id, 
      `Manual update: Status=${newStatus}, Battery=${newBattery}%, Location=${newLocation}`,
      'INFO'
    );

    loadData();
  };

  const handleSimulateError = async () => {
    if (!robot) return;
    await RobotApi.update(robot.id, { status: RobotStatus.ERROR });
    await RobotApi.createLog(robot.id, "CRITICAL: Motor malfunction detected", "ERROR");
    loadData();
  };

  if (!robot) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Fleet
      </button>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-gray-900">{robot.name}</h1>
            <StatusBadge status={robot.status} />
          </div>
          <p className="text-gray-500 text-sm">ID: {robot.id} • Type: {robot.type}</p>
        </div>
        
        <div className="flex items-center gap-3">
             <button 
              onClick={handleSimulateError}
              className="px-4 py-2 bg-red-50 text-red-700 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors border border-red-200"
            >
              Simulate Error
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Update Status
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Operating Mode</label>
                <select 
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as RobotStatus)}
                  className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                >
                  {Object.values(RobotStatus).map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Battery Level (%)</label>
                <input 
                  type="number" 
                  min="0" 
                  max="100"
                  value={newBattery}
                  onChange={(e) => setNewBattery(e.target.value)}
                  className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Current Location</label>
                <input 
                  type="text" 
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <button 
                onClick={handleUpdate}
                className="w-full py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Apply Updates
              </button>
            </div>
          </div>
        </div>

        {/* Info & Logs Column */}
        <div className="lg:col-span-2 space-y-6">
           {/* Quick Stats */}
           <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col items-center justify-center text-center">
              <Battery className={`w-6 h-6 mb-2 ${robot.batteryLevel < 20 ? 'text-red-500' : 'text-green-500'}`} />
              <span className="text-2xl font-bold text-gray-900">{robot.batteryLevel}%</span>
              <span className="text-xs text-gray-500">Battery</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col items-center justify-center text-center">
              <MapPin className="w-6 h-6 mb-2 text-blue-500" />
              <span className="text-lg font-semibold text-gray-900 truncate w-full px-2">{robot.location}</span>
              <span className="text-xs text-gray-500">Location</span>
            </div>
             <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col items-center justify-center text-center">
              <Activity className="w-6 h-6 mb-2 text-indigo-500" />
              <span className="text-lg font-semibold text-gray-900">{logs.length}</span>
              <span className="text-xs text-gray-500">Total Logs</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Activity Logs</h3>
            </div>
            <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
              {logs.length === 0 ? (
                <div className="p-6 text-center text-gray-500 text-sm">No activity recorded yet.</div>
              ) : (
                logs.map(log => (
                  <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        {log.level === 'ERROR' ? (
                          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-gray-300 mt-2 shrink-0" />
                        )}
                        <div>
                          <p className={`text-sm ${log.level === 'ERROR' ? 'text-red-700 font-medium' : 'text-gray-700'}`}>
                            {log.message}
                          </p>
                          <span className="text-xs text-gray-400">
                            {new Date(log.timestamp).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider
                        ${log.level === 'INFO' ? 'bg-gray-100 text-gray-600 border-gray-200' : 
                          log.level === 'WARN' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 
                          'bg-red-50 text-red-700 border-red-200'}`}
                      >
                        {log.level}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};