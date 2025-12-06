export enum RobotStatus {
  IDLE = 'IDLE',
  ACTIVE = 'ACTIVE',
  CHARGING = 'CHARGING',
  ERROR = 'ERROR'
}

export interface Robot {
  id: string;
  name: string;
  type: string;
  status: RobotStatus;
  batteryLevel: number;
  location: string;
  createdAt: string;
}

export interface RobotLog {
  id: string;
  robotId: string;
  timestamp: string;
  message: string;
  level: 'INFO' | 'WARN' | 'ERROR';
}

export type ViewState = 'LIST' | 'CREATE' | 'DETAIL';