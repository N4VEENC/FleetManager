import React from 'react';
import { RobotStatus } from '../types';

export const StatusBadge: React.FC<{ status: RobotStatus }> = ({ status }) => {
  const styles = {
    [RobotStatus.ACTIVE]: 'bg-green-100 text-green-800 border-green-200',
    [RobotStatus.IDLE]: 'bg-gray-100 text-gray-800 border-gray-200',
    [RobotStatus.CHARGING]: 'bg-blue-100 text-blue-800 border-blue-200',
    [RobotStatus.ERROR]: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status}
    </span>
  );
};