'use client';

import { use } from 'react';
import { useAuth } from '@/components/AuthProvider';
import Layout from '@/components/Layout';
import StudentProfile from '@/components/StudentProfile';
import LoginForm from '@/components/LoginForm';

interface StudentPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function StudentPage({ params }: StudentPageProps) {
  const resolvedParams = use(params);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  return (
    <Layout>
      <StudentProfile studentId={resolvedParams.id} />
    </Layout>
  );
}
