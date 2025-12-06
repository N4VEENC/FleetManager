import React, { useState, useEffect } from 'react';
import { RobotApi } from './services/api';
import { Robot, ViewState } from './types';
import { Layout } from './components/Layout';
import { RobotCard } from './components/RobotCard';
import { CreateRobot } from './components/CreateRobot';
import { RobotDetail } from './components/RobotDetail';
import { Plus } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('LIST');
  const [selectedRobotId, setSelectedRobotId] = useState<string | null>(null);
  const [robots, setRobots] = useState<Robot[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRobots = async () => {
    setLoading(true);
    const data = await RobotApi.getAll();
    setRobots(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRobots();
  }, []);

  const handleRobotClick = (id: string) => {
    setSelectedRobotId(id);
    setView('DETAIL');
  };

  const handleCreateSuccess = () => {
    fetchRobots();
    setView('LIST');
  };

  return (
    <Layout onHomeClick={() => setView('LIST')}>
      {view === 'LIST' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Fleet Status</h2>
              <p className="text-gray-500">Manage and monitor your active robots.</p>
            </div>
            <button
              onClick={() => setView('CREATE')}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
            >
              <Plus className="w-5 h-5" />
              Register Robot
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : robots.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500 mb-2">No robots registered yet.</p>
              <button 
                onClick={() => setView('CREATE')}
                className="text-indigo-600 font-medium hover:underline"
              >
                Register your first robot
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {robots.map((robot) => (
                <RobotCard 
                  key={robot.id} 
                  robot={robot} 
                  onClick={handleRobotClick} 
                />
              ))}
            </div>
          )}
        </div>
      )}

      {view === 'CREATE' && (
        <CreateRobot 
          onSuccess={handleCreateSuccess} 
          onCancel={() => setView('LIST')} 
        />
      )}

      {view === 'DETAIL' && selectedRobotId && (
        <RobotDetail 
          robotId={selectedRobotId} 
          onBack={() => setView('LIST')} 
        />
      )}
    </Layout>
  );
};

export default App;