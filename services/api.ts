import { Robot, RobotLog, RobotStatus } from '../types';

const STORAGE_KEY_ROBOTS = 'robots_data';
const STORAGE_KEY_LOGS = 'robots_logs';

const getRobotsFromStorage = (): Robot[] => {
  const data = localStorage.getItem(STORAGE_KEY_ROBOTS);
  return data ? JSON.parse(data) : [];
};

const saveRobotsToStorage = (robots: Robot[]) => {
  localStorage.setItem(STORAGE_KEY_ROBOTS, JSON.stringify(robots));
};

const getLogsFromStorage = (): RobotLog[] => {
  const data = localStorage.getItem(STORAGE_KEY_LOGS);
  return data ? JSON.parse(data) : [];
};

const saveLogsToStorage = (logs: RobotLog[]) => {
  localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
};

export const RobotApi = {
  getAll: async (): Promise<Robot[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getRobotsFromStorage()), 300);
    });
  },

  getById: async (id: string): Promise<Robot | undefined> => {
    return new Promise((resolve) => {
      const robots = getRobotsFromStorage();
      setTimeout(() => resolve(robots.find(r => r.id === id)), 200);
    });
  },

  create: async (data: Omit<Robot, 'id' | 'createdAt' | 'batteryLevel' | 'location'>): Promise<Robot> => {
    return new Promise((resolve) => {
      const robots = getRobotsFromStorage();
      const newRobot: Robot = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        batteryLevel: 100,
        location: 'Base Station',
        ...data
      };
      robots.push(newRobot);
      saveRobotsToStorage(robots);
      
      // Auto-log creation
      RobotApi.createLog(newRobot.id, "Robot registered successfully", "INFO");
      
      setTimeout(() => resolve(newRobot), 300);
    });
  },

  update: async (id: string, updates: Partial<Robot>): Promise<Robot | null> => {
    return new Promise((resolve) => {
      const robots = getRobotsFromStorage();
      const index = robots.findIndex(r => r.id === id);
      if (index === -1) {
        resolve(null);
        return;
      }
      
      const updatedRobot = { ...robots[index], ...updates };
      robots[index] = updatedRobot;
      saveRobotsToStorage(robots);
      setTimeout(() => resolve(updatedRobot), 300);
    });
  },

  getLogs: async (robotId: string): Promise<RobotLog[]> => {
    return new Promise((resolve) => {
      const logs = getLogsFromStorage();
      const robotLogs = logs.filter(l => l.robotId === robotId).sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      setTimeout(() => resolve(robotLogs), 200);
    });
  },

  createLog: async (robotId: string, message: string, level: 'INFO' | 'WARN' | 'ERROR'): Promise<RobotLog> => {
    return new Promise((resolve) => {
      const logs = getLogsFromStorage();
      const newLog: RobotLog = {
        id: crypto.randomUUID(),
        robotId,
        timestamp: new Date().toISOString(),
        message,
        level
      };
      logs.push(newLog);
      saveLogsToStorage(logs);
      setTimeout(() => resolve(newLog), 200);
    });
  }
};