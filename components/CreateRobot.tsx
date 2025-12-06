import React, { useState } from 'react';
import { RobotApi } from '../services/api';
import { RobotStatus } from '../types';
import { Save } from 'lucide-react';

interface CreateRobotProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const CreateRobot: React.FC<CreateRobotProps> = ({ onSuccess, onCancel }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !type) return;

    setLoading(true);
    try {
      await RobotApi.create({
        name,
        type,
        status: RobotStatus.IDLE
      });
      onSuccess();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Register New Robot</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Robot Name</label>
          <input
            type="text"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Unit-734"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Robot Type</label>
          <select
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Select a type...</option>
            <option value="Delivery">Delivery Drone</option>
            <option value="Cleaning">Cleaning Bot</option>
            <option value="Security">Security Patrol</option>
            <option value="Industrial">Industrial Arm</option>
          </select>
        </div>

        <div className="flex items-center gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Registering...' : 'Register Robot'}
          </button>
        </div>
      </form>
    </div>
  );
};