'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  Target,
  Globe,
  Calendar,
  BarChart3,
  CheckSquare
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Mock data for demonstration
const mockStats = {
  totalStudents: 1247,
  activeStudents: 892,
  studentsByStatus: {
    'Exploring': 234,
    'Shortlisting': 189,
    'Applying': 312,
    'Submitted': 157
  },
  studentsByCountry: {
    'United States': 456,
    'India': 234,
    'United Kingdom': 123,
    'Canada': 89,
    'Australia': 67,
    'Germany': 45,
    'Other': 233
  },
  recentInteractions: 1247,
  pendingTasks: 23,
  communicationsToday: 45,
  highIntentStudents: 89,
  needsFollowUp: 34
};

const statusColors = {
  'Exploring': '#3B82F6',
  'Shortlisting': '#F59E0B',
  'Applying': '#EF4444',
  'Submitted': '#10B981'
};

const countryColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16'];

const recentActivities = [
  {
    id: '1',
    type: 'new_student',
    description: 'Sarah Johnson registered and completed profile',
    timestamp: new Date('2024-01-15T10:30:00'),
    priority: 'high'
  },
  {
    id: '2',
    type: 'application_submitted',
    description: 'Ahmed Hassan submitted applications to 3 universities',
    timestamp: new Date('2024-01-15T09:15:00'),
    priority: 'medium'
  },
  {
    id: '3',
    type: 'communication',
    description: 'Follow-up email sent to Priya Patel',
    timestamp: new Date('2024-01-15T08:45:00'),
    priority: 'low'
  },
  {
    id: '4',
    type: 'high_engagement',
    description: 'Carlos Rodriguez asked 5 AI questions today',
    timestamp: new Date('2024-01-15T07:20:00'),
    priority: 'medium'
  }
];

const quickFilters = [
  {
    name: 'Students not contacted in 7 days',
    count: 34,
    color: 'bg-red-100 text-red-800',
    icon: AlertCircle
  },
  {
    name: 'High intent students',
    count: 89,
    color: 'bg-green-100 text-green-800',
    icon: Target
  },
  {
    name: 'Needs essay help',
    count: 23,
    color: 'bg-blue-100 text-blue-800',
    icon: MessageSquare
  },
  {
    name: 'Application deadline approaching',
    count: 12,
    color: 'bg-orange-100 text-orange-800',
    icon: Clock
  }
];

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'new_student':
      return <Users className="h-4 w-4 text-green-500" />;
    case 'application_submitted':
      return <CheckCircle className="h-4 w-4 text-blue-500" />;
    case 'communication':
      return <MessageSquare className="h-4 w-4 text-purple-500" />;
    case 'high_engagement':
      return <TrendingUp className="h-4 w-4 text-orange-500" />;
    default:
      return <Clock className="h-4 w-4 text-gray-500" />;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'text-red-600';
    case 'medium':
      return 'text-yellow-600';
    case 'low':
      return 'text-green-600';
    default:
      return 'text-gray-600';
  }
};

export default function Dashboard() {
  const [stats, setStats] = useState(mockStats);
  const [activities, setActivities] = useState(recentActivities);

  // Prepare data for charts
  const statusData = Object.entries(stats.studentsByStatus).map(([status, count]) => ({
    status,
    count,
    color: statusColors[status as keyof typeof statusColors]
  }));

  const countryData = Object.entries(stats.studentsByCountry).map(([country, count], index) => ({
    country,
    count,
    color: countryColors[index % countryColors.length]
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of student engagement and platform activity</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-indigo-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Students</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalStudents.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Students</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.activeStudents.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <MessageSquare className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Communications Today</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.communicationsToday}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckSquare className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending Tasks</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pendingTasks}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Filters</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickFilters.map((filter, index) => (
            <div key={index} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex-shrink-0">
                <filter.icon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{filter.name}</p>
                <p className={`text-lg font-semibold ${filter.color}`}>{filter.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Students by Status Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Students by Application Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Students by Country Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Students by Country</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={countryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ country, count }) => `${country}: ${count}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {countryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-xs text-gray-500">{formatDate(activity.timestamp)}</p>
                  <span className={`text-xs font-medium ${getPriorityColor(activity.priority)}`}>
                    {activity.priority.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Target className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">High Intent Students</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.highIntentStudents}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Need Follow-up</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.needsFollowUp}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Recent Interactions</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.recentInteractions}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
