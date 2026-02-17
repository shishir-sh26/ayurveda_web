import React, { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { logService } from '../services/api';
import { DailyLog } from '../types';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/Card';
import { Calendar, Battery, Moon, Activity } from 'lucide-react';

export const WeeklyPlan: React.FC = () => {
  const { user } = useAppStore();
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      logService.getWeeklyLogs(user.id)
        .then(data => {
          setLogs(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) return (
    <Layout>
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-earthy-green"></div>
        </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Weekly Plan & History</h1>
          <p className="text-gray-500 dark:text-gray-400">Your recent health journey at a glance.</p>
        </div>

        {logs.length === 0 ? (
          <Card className="text-center py-12">
             <p className="text-gray-500">No logs found for this week. Start tracking to see your trends!</p>
          </Card>
        ) : (
            <div className="grid gap-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-800 dark:text-blue-200">
                                <Battery className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Avg Energy</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {(logs.reduce((acc, log) => acc + log.energyLevel, 0) / logs.length).toFixed(1)}
                                    <span className="text-sm font-normal text-gray-400">/10</span>
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-indigo-50 border-indigo-100 dark:bg-indigo-900/20 dark:border-indigo-800">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg dark:bg-indigo-800 dark:text-indigo-200">
                                <Moon className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Avg Sleep</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {(logs.reduce((acc, log) => acc + log.sleepHours, 0) / logs.length).toFixed(1)}
                                    <span className="text-sm font-normal text-gray-400"> hrs</span>
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="bg-green-50 border-green-100 dark:bg-green-900/20 dark:border-green-800">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 text-green-600 rounded-lg dark:bg-green-800 dark:text-green-200">
                                <Activity className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Logged Days</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                    {logs.length}
                                    <span className="text-sm font-normal text-gray-400">/7</span>
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Logs List */}
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-4">Recent Entries</h2>
                <div className="space-y-4">
                    {logs.map((log) => (
                        <Card key={log.id} className="hover:shadow-md transition-shadow dark:bg-gray-800 dark:border-gray-700">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-center bg-gray-100 dark:bg-gray-700 p-2 rounded-lg min-w-[60px]">
                                        <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400 mb-1" />
                                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{new Date(log.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="flex items-center gap-1 text-sm bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full dark:bg-blue-900/30 dark:text-blue-300">
                                                <Battery className="h-3 w-3" /> Energy: {log.energyLevel}
                                            </span>
                                            <span className="flex items-center gap-1 text-sm bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full dark:bg-indigo-900/30 dark:text-indigo-300">
                                                <Moon className="h-3 w-3" /> Sleep: {log.sleepHours}h
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-1">
                                            <span className="font-medium">Routine:</span> {log.routine}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="text-right text-sm text-gray-500 dark:text-gray-400">
                                    <p><span className="font-medium">Food:</span> {log.food}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        )}
      </div>
    </Layout>
  );
};
