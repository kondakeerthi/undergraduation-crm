'use client';

import { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Plus, 
  Search, 
  Filter, 
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  User
} from 'lucide-react';
import { Communication } from '@/types';

// Mock data for demonstration
const mockCommunications: Communication[] = [
  {
    id: '1',
    studentId: '1',
    type: 'email',
    direction: 'outbound',
    subject: 'Essay Writing Tips',
    content: 'Sent comprehensive essay writing guide with examples and best practices.',
    timestamp: new Date('2024-01-15T11:00:00'),
    status: 'delivered',
    senderId: 'admin1',
    senderName: 'John Smith',
  },
  {
    id: '2',
    studentId: '2',
    type: 'call',
    direction: 'outbound',
    content: 'Called to discuss university shortlist and application timeline. Student is very interested in STEM programs.',
    timestamp: new Date('2024-01-15T10:30:00'),
    status: 'delivered',
    senderId: 'admin1',
    senderName: 'John Smith',
  },
  {
    id: '3',
    studentId: '3',
    type: 'email',
    direction: 'inbound',
    subject: 'Question about application deadlines',
    content: 'Student asked about early decision deadlines for target universities.',
    timestamp: new Date('2024-01-15T09:15:00'),
    status: 'read',
    senderId: 'student3',
    senderName: 'Priya Patel',
  },
  {
    id: '4',
    studentId: '4',
    type: 'sms',
    direction: 'outbound',
    content: 'Reminder: Application deadline for UCLA is approaching. Please submit your materials soon.',
    timestamp: new Date('2024-01-15T08:45:00'),
    status: 'delivered',
    senderId: 'admin2',
    senderName: 'Jane Doe',
  },
  {
    id: '5',
    studentId: '1',
    type: 'email',
    direction: 'outbound',
    subject: 'Follow-up on essay progress',
    content: 'Checking in on essay writing progress and offering additional support.',
    timestamp: new Date('2024-01-14T16:20:00'),
    status: 'read',
    senderId: 'admin1',
    senderName: 'John Smith',
  },
];

const getCommunicationIcon = (type: string) => {
  switch (type) {
    case 'email':
      return <Mail className="h-5 w-5 text-blue-500" />;
    case 'call':
      return <Phone className="h-5 w-5 text-green-500" />;
    case 'sms':
      return <MessageSquare className="h-5 w-5 text-purple-500" />;
    case 'meeting':
      return <Calendar className="h-5 w-5 text-orange-500" />;
    default:
      return <MessageSquare className="h-5 w-5 text-gray-500" />;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'sent':
      return <Send className="h-4 w-4 text-blue-500" />;
    case 'delivered':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'read':
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case 'failed':
      return <AlertCircle className="h-4 w-4 text-red-500" />;
    default:
      return <Clock className="h-4 w-4 text-gray-500" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'sent':
      return 'bg-blue-100 text-blue-800';
    case 'delivered':
      return 'bg-green-100 text-green-800';
    case 'read':
      return 'bg-green-100 text-green-800';
    case 'failed':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export default function Communications() {
  const [communications, setCommunications] = useState<Communication[]>(mockCommunications);
  const [filteredCommunications, setFilteredCommunications] = useState<Communication[]>(mockCommunications);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [directionFilter, setDirectionFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [newMessage, setNewMessage] = useState({
    type: 'email',
    studentId: '',
    subject: '',
    content: '',
  });

  useEffect(() => {
    let filtered = communications;

    if (searchTerm) {
      filtered = filtered.filter(
        (comm) =>
          comm.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          comm.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          comm.senderName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter((comm) => comm.type === typeFilter);
    }

    if (directionFilter !== 'all') {
      filtered = filtered.filter((comm) => comm.direction === directionFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((comm) => comm.status === statusFilter);
    }

    setFilteredCommunications(filtered);
  }, [communications, searchTerm, typeFilter, directionFilter, statusFilter]);

  const handleSendMessage = () => {
    if (newMessage.content.trim()) {
      const communication: Communication = {
        id: Date.now().toString(),
        studentId: newMessage.studentId,
        type: newMessage.type as 'email' | 'sms' | 'call' | 'meeting',
        direction: 'outbound',
        subject: newMessage.subject,
        content: newMessage.content,
        timestamp: new Date(),
        status: 'sent',
        senderId: 'current-admin',
        senderName: 'Current Admin',
      };
      setCommunications([communication, ...communications]);
      setNewMessage({ type: 'email', studentId: '', subject: '', content: '' });
      setShowNewMessage(false);
    }
  };

  const communicationTypes = ['email', 'call', 'sms', 'meeting'];
  const directions = ['inbound', 'outbound'];
  const statuses = ['sent', 'delivered', 'read', 'failed'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Communications</h1>
          <p className="text-gray-600">Track and manage all student communications</p>
        </div>
        <button
          onClick={() => setShowNewMessage(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Message
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search communications..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 placeholder-gray-600"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <select
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Types</option>
              {communicationTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
            <select
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              value={directionFilter}
              onChange={(e) => setDirectionFilter(e.target.value)}
            >
              <option value="all">All Directions</option>
              {directions.map((direction) => (
                <option key={direction} value={direction}>
                  {direction.charAt(0).toUpperCase() + direction.slice(1)}
                </option>
              ))}
            </select>
            <select
              className="border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* New Message Modal */}
      {showNewMessage && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Send New Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                    value={newMessage.type}
                    onChange={(e) => setNewMessage({ ...newMessage, type: e.target.value })}
                  >
                    <option value="email">Email</option>
                    <option value="sms">SMS</option>
                    <option value="call">Call</option>
                    <option value="meeting">Meeting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                  <input
                    type="text"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 placeholder-gray-600"
                    value={newMessage.studentId}
                    onChange={(e) => setNewMessage({ ...newMessage, studentId: e.target.value })}
                    placeholder="Enter student ID"
                  />
                </div>
                {newMessage.type === 'email' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 placeholder-gray-600"
                      value={newMessage.subject}
                      onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
                      placeholder="Enter subject"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 placeholder-gray-600"
                    rows={4}
                    value={newMessage.content}
                    onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                    placeholder="Enter your message"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={() => setShowNewMessage(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Communications List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Communications ({filteredCommunications.length})
          </h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {filteredCommunications.map((comm) => (
            <li key={comm.id} className="px-4 py-4 hover:bg-gray-50">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {getCommunicationIcon(comm.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-gray-900">
                        {comm.type.charAt(0).toUpperCase() + comm.type.slice(1)} - {comm.senderName}
                      </p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(comm.status)}`}>
                        {getStatusIcon(comm.status)}
                        <span className="ml-1">{comm.status}</span>
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{formatDate(comm.timestamp)}</p>
                  </div>
                  {comm.subject && (
                    <p className="text-sm font-medium text-gray-700 mt-1">{comm.subject}</p>
                  )}
                  <p className="text-sm text-gray-600 mt-1">{comm.content}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className={`text-xs font-medium ${
                      comm.direction === 'outbound' ? 'text-blue-600' : 'text-green-600'
                    }`}>
                      {comm.direction === 'outbound' ? 'Sent' : 'Received'}
                    </span>
                    <span className="text-xs text-gray-500">Student ID: {comm.studentId}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
