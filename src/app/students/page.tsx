'use client';

import { useAuth } from '@/components/AuthProvider';
import Layout from '@/components/Layout';
import StudentDirectory from '@/components/StudentDirectory';
import LoginForm from '@/components/LoginForm';

export default function StudentsPage() {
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
      <StudentDirectory />
    </Layout>
  );
}
