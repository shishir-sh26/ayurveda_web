
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { logService } from '../services/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Layout } from '../components/Layout';
import { DailyLog as DailyLogType } from '../types';
import { Moon, Sun, Coffee, Utensils } from 'lucide-react';

export const DailyLog: React.FC = () => {
  const navigate = useNavigate();
  const { user, addLog } = useAppStore();

  const [energyLevel, setEnergyLevel] = useState(5);
  const [sleepHours, setSleepHours] = useState(7);
  const [sleepQuality, setSleepQuality] = useState('Medium');
  const [routine, setRoutine] = useState('');
  const [food, setFood] = useState('');
  const [menstruation, setMenstruation] = useState(false);
  const [crampSeverity, setCrampSeverity] = useState(0);

  if (!user) {
    return <div>Please login first.</div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const newLog: DailyLogType = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      energyLevel,
      sleepHours,
      sleepQuality,
      routine,
      food,
      biologicalContext: user.gender === 'female' ? {
        menstruation,
        crampSeverity: menstruation ? crampSeverity : undefined
      } : undefined
    };

    try {
      await logService.submitDailyLog(user.id, newLog);
      addLog(newLog);
      // We could fetch insights here and pass them to the next page, 
      // or let the Insights page fetch them. 
      // For now, let's navigate to insights where it will fetch fresh data.
      navigate('/insights');
    } catch (error) {
      console.error("Failed to submit log", error);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-earthy-green">Daily Check-in</h1>
          <p className="text-gray-500">How are you feeling today?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Energy Level Slider */}
          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-4">
               <Sun className="text-yellow-500" />
               <h3 className="text-lg font-semibold text-gray-800">Energy Level</h3>
            </div>
            <div className="px-2">
              <input
                type="range"
                min="1"
                max="10"
                value={energyLevel}
                onChange={(e) => setEnergyLevel(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-earthy-green"
              />
              <div className="flex justify-between mt-2 text-sm text-gray-500">
                <span>Low</span>
                <span className="font-bold text-earthy-green text-lg">{energyLevel}</span>
                <span>High</span>
              </div>
            </div>
          </Card>

          {/* Sleep Tracking */}
          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="text-indigo-500" />
              <h3 className="text-lg font-semibold text-gray-800">Sleep</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Hours slept"
                type="number"
                min="0"
                max="24"
                step="0.5"
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quality</label>
                <select
                  value={sleepQuality}
                  onChange={(e) => setSleepQuality(e.target.value)}
                  className="block w-full rounded-2xl border-gray-300 shadow-sm focus:border-earthy-green focus:ring-earthy-green sm:text-sm px-4 py-2 border"
                >
                  <option value="Poor">Poor</option>
                  <option value="Medium">Medium</option>
                  <option value="Good">Good</option>
                  <option value="Excellent">Excellent</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Biological Context (Targeted) */}
          {user.gender === 'female' && (
            <Card className="border-l-4 border-pink-400 bg-pink-50/30">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Cycle Tracking</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    id="period-toggle"
                    type="checkbox"
                    checked={menstruation}
                    onChange={(e) => setMenstruation(e.target.checked)}
                    className="h-5 w-5 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                  />
                  <label htmlFor="period-toggle" className="ml-2 block text-sm text-gray-900">
                    Menstruation Active?
                  </label>
                </div>
                
                {menstruation && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cramp Severity (1-10)</label>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={crampSeverity}
                      onChange={(e) => setCrampSeverity(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
                    />
                    <div className="text-center font-bold text-pink-600 mt-1">{crampSeverity}</div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Routine & Food */}
          <Card>
            <div className="grid md:grid-cols-2 gap-6">
               <div>
                  <div className="flex items-center gap-2 mb-2">
                     <Coffee className="h-5 w-5 text-brown-600" />
                     <label className="font-medium text-gray-700">Morning Routine</label>
                  </div>
                  <textarea
                    rows={3}
                    className="block w-full rounded-2xl border-gray-300 shadow-sm focus:border-earthy-green focus:ring-earthy-green sm:text-sm px-4 py-2 border"
                    placeholder="Yoga, meditation, warm water..."
                    value={routine}
                    onChange={(e) => setRoutine(e.target.value)}
                  />
               </div>
               <div>
                  <div className="flex items-center gap-2 mb-2">
                     <Utensils className="h-5 w-5 text-orange-600" />
                     <label className="font-medium text-gray-700">Food Consumption</label>
                  </div>
                  <textarea
                    rows={3}
                    className="block w-full rounded-2xl border-gray-300 shadow-sm focus:border-earthy-green focus:ring-earthy-green sm:text-sm px-4 py-2 border"
                    placeholder="Briefly describe meals..."
                    value={food}
                    onChange={(e) => setFood(e.target.value)}
                  />
               </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg" className="min-w-[200px]">
              Analyze Day
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};
