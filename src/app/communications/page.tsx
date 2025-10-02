'use client';

import { useAuth } from '@/components/AuthProvider';
import Layout from '@/components/Layout';
import Communications from '@/components/Communications';
import LoginForm from '@/components/LoginForm';

export default function CommunicationsPage() {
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
      <Communications />
    </Layout>
  );
}
