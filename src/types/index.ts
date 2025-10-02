export interface Student {
  id: string;
  name: string;
  email: string;
  phone?: string;
  grade: string;
  country: string;
  applicationStatus: 'Exploring' | 'Shortlisting' | 'Applying' | 'Submitted';
  lastActive: Date;
  createdAt: Date;
  updatedAt: Date;
  profilePicture?: string;
  targetUniversities?: string[];
  interests?: string[];
  gpa?: number;
  satScore?: number;
  actScore?: number;
  toeflScore?: number;
  ieltsScore?: number;
}

export interface Interaction {
  id: string;
  studentId: string;
  type: 'login' | 'ai_question' | 'document_upload' | 'profile_update' | 'university_search';
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface Communication {
  id: string;
  studentId: string;
  type: 'email' | 'sms' | 'call' | 'meeting';
  direction: 'inbound' | 'outbound';
  subject?: string;
  content: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  senderId: string;
  senderName: string;
}

export interface InternalNote {
  id: string;
  studentId: string;
  content: string;
  authorId: string;
  authorName: string;
  timestamp: Date;
  isPrivate: boolean;
  tags?: string[];
}

export interface Task {
  id: string;
  studentId?: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedByName: string;
  dueDate: Date;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  completedAt?: Date;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'advisor';
  permissions: string[];
  lastLogin: Date;
  isActive: boolean;
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  studentsByStatus: Record<string, number>;
  studentsByCountry: Record<string, number>;
  recentInteractions: number;
  pendingTasks: number;
  communicationsToday: number;
}

export interface FilterOptions {
  status?: string[];
  country?: string[];
  lastActive?: {
    from?: Date;
    to?: Date;
  };
  hasUnreadMessages?: boolean;
  needsFollowUp?: boolean;
  highIntent?: boolean;
}
