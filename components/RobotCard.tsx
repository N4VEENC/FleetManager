import React from 'react';
import { Battery, MapPin, Activity } from 'lucide-react';
import { Robot } from '../types';
import { StatusBadge } from './StatusBadge';

interface RobotCardProps {
  robot: Robot;
  onClick: (id: string) => void;
}

export const RobotCard: React.FC<RobotCardProps> = ({ robot, onClick }) => {
  return (
    <div 
      onClick={() => onClick(robot.id)}
      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {robot.name}
          </h3>
          <p className="text-sm text-gray-500">{robot.type}</p>
        </div>
        <StatusBadge status={robot.status} />
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Battery className={`w-4 h-4 ${robot.batteryLevel < 20 ? 'text-red-500' : 'text-gray-400'}`} />
          <span>{robot.batteryLevel}%</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="truncate">{robot.location}</span>
        </div>
      </div>
    </div>
  );
};