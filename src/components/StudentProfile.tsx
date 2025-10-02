'use client';

import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Target,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Student, Interaction, Communication, InternalNote } from '@/types';

// Mock data for demonstration
const mockStudent: Student = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@email.com',
  phone: '+1-555-0123',
  grade: '12th',
  country: 'United States',
  applicationStatus: 'Applying',
  lastActive: new Date('2024-01-15'),
  createdAt: new Date('2023-09-01'),
  updatedAt: new Date('2024-01-15'),
  gpa: 3.8,
  satScore: 1450,
  targetUniversities: ['Stanford', 'MIT', 'UC Berkeley'],
  interests: ['Computer Science', 'Robotics', 'AI/ML'],
};

const mockInteractions: Interaction[] = [
  {
    id: '1',
    studentId: '1',
    type: 'login',
    description: 'Logged into platform',
    timestamp: new Date('2024-01-15T10:30:00'),
  },
  {
    id: '2',
    studentId: '1',
    type: 'ai_question',
    description: 'Asked: "What are the best extracurriculars for CS applicants?"',
    timestamp: new Date('2024-01-15T09:15:00'),
  },
  {
    id: '3',
    studentId: '1',
    type: 'document_upload',
    description: 'Uploaded SAT score report',
    timestamp: new Date('2024-01-14T16:45:00'),
  },
  {
    id: '4',
    studentId: '1',
    type: 'university_search',
    description: 'Searched for universities with strong CS programs',
    timestamp: new Date('2024-01-14T14:20:00'),
  },
];

const mockCommunications: Communication[] = [
  {
    id: '1',
    studentId: '1',
    type: 'email',
    direction: 'outbound',
    subject: 'Essay Writing Tips',
    content: 'Sent essay writing guide and tips for college applications.',
    timestamp: new Date('2024-01-15T11:00:00'),
    status: 'delivered',
    senderId: 'admin1',
    senderName: 'John Smith',
  },
  {
    id: '2',
    studentId: '1',
    type: 'call',
    direction: 'outbound',
    content: 'Called to discuss university shortlist and application timeline.',
    timestamp: new Date('2024-01-12T15:30:00'),
    status: 'delivered',
    senderId: 'admin1',
    senderName: 'John Smith',
  },
];

const mockNotes: InternalNote[] = [
  {
    id: '1',
    studentId: '1',
    content: 'High potential student with strong academic record. Very engaged with platform.',
    authorId: 'admin1',
    authorName: 'John Smith',
    timestamp: new Date('2024-01-15T12:00:00'),
    isPrivate: false,
    tags: ['high-potential', 'engaged'],
  },
  {
    id: '2',
    studentId: '1',
    content: 'Needs help with essay writing. Schedule follow-up call.',
    authorId: 'admin2',
    authorName: 'Jane Doe',
    timestamp: new Date('2024-01-14T10:00:00'),
    isPrivate: true,
    tags: ['essay-help', 'follow-up'],
  },
];

const getStatusProgress = (status: string) => {
  const statusMap = {
    Exploring: 25,
    Shortlisting: 50,
    Applying: 75,
    Submitted: 100,
  };
  return statusMap[status as keyof typeof statusMap] || 0;
};

const getInteractionIcon = (type: string) => {
  switch (type) {
    case 'login':
      return <Clock className="h-4 w-4 text-blue-500" />;
    case 'ai_question':
      return <MessageSquare className="h-4 w-4 text-green-500" />;
    case 'document_upload':
      return <BookOpen className="h-4 w-4 text-purple-500" />;
    case 'university_search':
      return <Target className="h-4 w-4 text-orange-500" />;
    default:
      return <Clock className="h-4 w-4 text-gray-500" />;
  }
};

const getCommunicationIcon = (type: string) => {
  switch (type) {
    case 'email':
      return <Mail className="h-4 w-4 text-blue-500" />;
    case 'call':
      return <Phone className="h-4 w-4 text-green-500" />;
    case 'sms':
      return <MessageSquare className="h-4 w-4 text-purple-500" />;
    default:
      return <MessageSquare className="h-4 w-4 text-gray-500" />;
  }
};

export default function StudentProfile({ studentId }: { studentId: string }) {
  const [student, setStudent] = useState<Student>(mockStudent);
  const [interactions, setInteractions] = useState<Interaction[]>(mockInteractions);
  const [communications, setCommunications] = useState<Communication[]>(mockCommunications);
  const [notes, setNotes] = useState<InternalNote[]>(mockNotes);
  const [newNote, setNewNote] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);

  const handleAddNote = () => {
    if (newNote.trim()) {
      const note: InternalNote = {
        id: Date.now().toString(),
        studentId,
        content: newNote,
        authorId: 'current-admin',
        authorName: 'Current Admin',
        timestamp: new Date(),
        isPrivate: false,
        tags: [],
      };
      setNotes([note, ...notes]);
      setNewNote('');
      setShowAddNote(false);
    }
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId));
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

  const progress = getStatusProgress(student.applicationStatus);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-md">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{student.name}</h1>
            <p className="text-gray-600">{student.email}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Mail className="h-4 w-4 mr-2" />
            Send Email
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
            <Phone className="h-4 w-4 mr-2" />
            Call
          </button>
        </div>
      </div>

      {/* Basic Info */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="text-sm text-gray-900">{student.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Phone className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Phone</p>
              <p className="text-sm text-gray-900">{student.phone}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Country</p>
              <p className="text-sm text-gray-900">{student.country}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <BookOpen className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Grade</p>
              <p className="text-sm text-gray-900">{student.grade}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Last Active</p>
              <p className="text-sm text-gray-900">{formatDate(student.lastActive)}</p>
            </div>
          </div>
          {student.gpa && (
            <div className="flex items-center space-x-3">
              <Target className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-500">GPA</p>
                <p className="text-sm text-gray-900">{student.gpa}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg shadow border border-blue-200">
        <div className="flex items-center mb-4">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
          </div>
          <div className="ml-3">
            <h2 className="text-lg font-semibold text-gray-900">AI Student Summary</h2>
            <p className="text-sm text-gray-600">Automated insights and recommendations</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <h3 className="text-sm font-medium text-gray-900 mb-2">🎯 Engagement Level</h3>
            <p className="text-sm text-gray-700">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-2">
                High Engagement
              </span>
              Sarah shows strong engagement with 5+ platform interactions this week, including AI questions about CS extracurriculars and document uploads.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <h3 className="text-sm font-medium text-gray-900 mb-2">📈 Application Readiness</h3>
            <p className="text-sm text-gray-700">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mr-2">
                Needs Essay Help
              </span>
              Strong academic profile (GPA: 3.8, SAT: 1450) but may need support with essay writing based on recent communications.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <h3 className="text-sm font-medium text-gray-900 mb-2">🎓 University Fit</h3>
            <p className="text-sm text-gray-700">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-2">
                Good Match
              </span>
              Target universities (Stanford, MIT, UC Berkeley) align well with CS interests and academic profile. Consider adding 1-2 safety schools.
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-blue-100">
            <h3 className="text-sm font-medium text-gray-900 mb-2">📅 Next Steps</h3>
            <p className="text-sm text-gray-700">
              • Schedule essay writing workshop<br/>
              • Review extracurricular activities for CS applications<br/>
              • Explore internship opportunities in robotics/AI<br/>
              • Set up university visit schedule
            </p>
          </div>
        </div>
      </div>

      {/* Application Progress */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Application Progress</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-2">
              <span>Current Status: {student.applicationStatus}</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          {student.targetUniversities && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Target Universities</p>
              <div className="flex flex-wrap gap-2">
                {student.targetUniversities.map((university, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                  >
                    {university}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interaction Timeline */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {interactions.map((interaction) => (
              <div key={interaction.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {getInteractionIcon(interaction.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{interaction.description}</p>
                  <p className="text-xs text-gray-500">{formatDate(interaction.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Communication Log */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Communication History</h2>
          <div className="space-y-4">
            {communications.map((comm) => (
              <div key={comm.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {getCommunicationIcon(comm.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {comm.type.charAt(0).toUpperCase() + comm.type.slice(1)} - {comm.senderName}
                    </p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      comm.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {comm.status}
                    </span>
                  </div>
                  {comm.subject && (
                    <p className="text-sm text-gray-700 font-medium">{comm.subject}</p>
                  )}
                  <p className="text-sm text-gray-600">{comm.content}</p>
                  <p className="text-xs text-gray-500">{formatDate(comm.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Internal Notes */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Internal Notes</h2>
          <button
            onClick={() => setShowAddNote(!showAddNote)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Note
          </button>
        </div>

        {showAddNote && (
          <div className="mb-4 p-4 border border-gray-200 rounded-md">
            <textarea
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              rows={3}
              placeholder="Add a note about this student..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
            />
            <div className="mt-2 flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowAddNote(false);
                  setNewNote('');
                }}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddNote}
                className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Save Note
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {notes.map((note) => (
            <div key={note.id} className="border border-gray-200 rounded-md p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <p className="text-sm font-medium text-gray-900">{note.authorName}</p>
                    <span className="text-xs text-gray-500">{formatDate(note.timestamp)}</span>
                    {note.isPrivate && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Private
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700">{note.content}</p>
                  {note.tags && note.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {note.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="ml-2 p-1 text-gray-400 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
