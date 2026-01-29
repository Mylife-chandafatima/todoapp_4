'use client';

import { useState, useEffect } from 'react';
import { 
  Target, 
  CheckCircle, 
  Circle, 
  AlertTriangle, 
  Calendar, 
  TrendingUp, 
  Clock, 
  Plus,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Complete project proposal',
      completed: false,
      priority: 'high',
      dueDate: '2025-01-30',
      createdAt: '2025-01-25',
    },
    {
      id: '2',
      title: 'Team meeting preparation',
      completed: false,
      priority: 'medium',
      dueDate: '2025-01-28',
      createdAt: '2025-01-24',
    },
    {
      id: '3',
      title: 'Review quarterly reports',
      completed: true,
      priority: 'high',
      dueDate: '2025-01-20',
      createdAt: '2025-01-15',
    },
    {
      id: '4',
      title: 'Update documentation',
      completed: false,
      priority: 'low',
      createdAt: '2025-01-22',
    },
    {
      id: '5',
      title: 'Client follow-up',
      completed: false,
      priority: 'medium',
      dueDate: '2025-01-29',
      createdAt: '2025-01-23',
    },
  ]);

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0,
    overdue: 0,
  });

  useEffect(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const highPriority = tasks.filter(task => task.priority === 'high' && !task.completed).length;
    const overdue = tasks.filter(task => 
      task.dueDate && 
      new Date(task.dueDate) < new Date() && 
      !task.completed
    ).length;

    setStats({
      total,
      completed,
      pending,
      highPriority,
      overdue,
    });
  }, [tasks]);

  const upcomingTasks = tasks
    .filter(task => !task.completed && task.dueDate)
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 5);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500 dark:text-red-400';
      case 'medium': return 'text-yellow-500 dark:text-yellow-400';
      case 'low': return 'text-green-500 dark:text-green-400';
      default: return 'text-slate-500 dark:text-slate-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Overview of your tasks and productivity</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-zinc-800">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30 mr-4">
                <Target className="w-6 h-6 text-purple-500 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Total Tasks</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-zinc-800">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30 mr-4">
                <CheckCircle className="w-6 h-6 text-green-500 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Completed</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.completed}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-zinc-800">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 mr-4">
                <Circle className="w-6 h-6 text-blue-500 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Pending</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.pending}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-zinc-800">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/30 mr-4">
                <AlertTriangle className="w-6 h-6 text-red-500 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">High Priority</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.highPriority}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-zinc-800">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-orange-100 dark:bg-orange-900/30 mr-4">
                <Clock className="w-6 h-6 text-orange-500 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Overdue</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.overdue}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Tasks */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Upcoming Tasks</h2>
                <Button 
                  variant="outline" 
                  className="border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-slate-300"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Task
                </Button>
              </div>
              
              <div className="space-y-4">
                {upcomingTasks.length > 0 ? (
                  upcomingTasks.map((task) => (
                    <div 
                      key={task.id} 
                      className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-white">{task.title}</h3>
                          <div className="flex items-center mt-2 space-x-4">
                            <span className={`text-sm flex items-center ${getPriorityColor(task.priority)}`}>
                              <AlertTriangle className="w-4 h-4 mr-1" />
                              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                            </span>
                            <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(task.dueDate!).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-500 dark:text-slate-400">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-slate-500 dark:text-slate-400">No upcoming tasks</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Productivity Chart and Recent Activity */}
          <div className="space-y-8">
            {/* Productivity Chart */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-zinc-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Productivity</h2>
              <div className="flex items-end h-40 gap-2 mt-8">
                {[65, 80, 70, 90, 75, 85, 95].map((height, index) => (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div 
                      className="w-full bg-gradient-to-t from-purple-400 to-purple-500 rounded-t-lg"
                      style={{ height: `${height}%` }}
                    ></div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-zinc-800">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-500 dark:text-slate-400">Completion Rate</span>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">
                    {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-zinc-800 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-purple-400 to-purple-500 h-2 rounded-full" 
                    style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-6 border border-slate-200 dark:border-zinc-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 mr-3">
                    <CheckCircle className="w-4 h-4 text-green-500 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-white text-sm">Completed "Review quarterly reports"</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 mr-3">
                    <Plus className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-white text-sm">Added "Client follow-up" task</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 mr-3">
                    <Target className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-white text-sm">Updated "Project proposal" deadline</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">Yesterday</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}